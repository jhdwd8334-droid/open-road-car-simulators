import * as THREE from 'three';

export const VEHICLES = [
  {id:'sedan',name:'AURORA SEDAN',type:'COMFORT • BALANCED',color:'#b9c7d5',mass:1420,power:155,max:190,accel:10.5,brake:17,steer:1.0,gears:6},
  {id:'suv',name:'TRAILBLAZER SUV',type:'UTILITY • ALL-ROUND',color:'#718b75',mass:1980,power:210,max:175,accel:8.2,brake:15,steer:.82,gears:6},
  {id:'sport',name:'VORTEX GT',type:'SPORT • HIGH PERFORMANCE',color:'#b94d3e',mass:1280,power:320,max:270,accel:14,brake:22,steer:1.18,gears:7}
];

const mat=(color,roughness=.55,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function box(parent,w,h,d,x,y,z,material, bevel=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function wheel(parent,x,z,r=.39){const group=new THREE.Group();group.position.set(x,.48,z);parent.add(group);const tire=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.22,24),mat('#151a1e',.88));tire.rotation.z=Math.PI/2;tire.castShadow=true;group.add(tire);const rim=new THREE.Mesh(new THREE.CylinderGeometry(r*.58,r*.58,.235,16),mat('#aeb9c0',.28,.8));rim.rotation.z=Math.PI/2;group.add(rim);const hub=new THREE.Mesh(new THREE.CylinderGeometry(r*.18,r*.18,.25,12),mat('#283640',.25,.9));hub.rotation.z=Math.PI/2;group.add(hub);return group;}

export function createCar(spec,color){
  const root=new THREE.Group(); const bodyMat=mat(color,.28,.55), glass= new THREE.MeshStandardMaterial({color:'#192c3a',roughness:.12,metalness:.4,transparent:true,opacity:.88}), trim=mat('#10171d',.5), chrome=mat('#aebdc6',.2,.85), lamp= new THREE.MeshStandardMaterial({color:'#fff2cc',emissive:'#fff0bf',emissiveIntensity:1.8}), red= new THREE.MeshStandardMaterial({color:'#e63d32',emissive:'#8b100b',emissiveIntensity:1});
  const isSuv=spec.id==='suv', isSport=spec.id==='sport'; const width=isSuv?2.05:1.88, length=isSport?4.35:4.65, height=isSuv?1.58:1.38;
  // Sculpted lower body and shoulder volumes
  box(root,width,.55,length,0,.73,0,bodyMat);
  const hood=box(root,width*.94,.22,length*.32,0,1.05,-length*.31,bodyMat);hood.rotation.x=-.025;
  box(root,width*.96,.25,length*.25,0,.99,length*.34,bodyMat);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(width*.78,height*.55,length*.48),glass);cabin.position.set(0,1.37,-.02);cabin.castShadow=true;root.add(cabin);
  // Roof and pillars
  box(root,width*.79,.12,length*.45,0,1.68,-.02,bodyMat);
  for(const x of [-1,1]){for(const z of [-.62,.62]){const pillar=box(root,.075,.52,.09,x*width*.37,1.38,z,bodyMat);pillar.rotation.x=z>0?-.15:.15;}}
  // Front/rear fascia, bumpers, grille
  box(root,width*.96,.19,.16,0,.59,-length*.49,trim);box(root,width*.96,.18,.16,0,.59,length*.49,trim);
  box(root,width*.42,.16,.035,0,.76,-length*.505,chrome);
  for(const x of [-1,1]){box(root,.34,.13,.055,x*width*.34,.91,-length*.49,lamp);box(root,.34,.13,.055,x*width*.34,.91,length*.49,red);box(root,.25,.12,.25,x*width*.53,1.08,-.35,bodyMat);}
  // Side skirts, mirrors and door seams
  for(const x of [-1,1]){box(root,.07,.17,length*.62,x*width*.5,.56,0,trim);const mirror=box(root,.22,.13,.18,x*width*.53,1.25,-.48,bodyMat);mirror.rotation.z=x*.15;}
  // Wheel arches and wheels
  const wheels=[];for(const x of [-width*.51,width*.51])for(const z of [-length*.32,length*.32]){const arch=new THREE.Mesh(new THREE.TorusGeometry(.43,.075,8,24,Math.PI),trim);arch.rotation.z=Math.PI;arch.rotation.y=Math.PI/2;arch.position.set(x,.49,z);root.add(arch);wheels.push(wheel(root,x,z,isSuv?.43:.39));}
  // Interior visible through glass
  const interior=mat('#252d32',.9);box(root,width*.68,.14,length*.4,0,1.12,0,interior);box(root,width*.65,.16,.14,0,1.27,-.35,interior);
  const steering=new THREE.Mesh(new THREE.TorusGeometry(.22,.025,8,24),mat('#111719'));steering.position.set(-.43,1.27,-.4);steering.rotation.y=.3;root.add(steering);
  const dash=box(root,.95,.12,.28,0,1.25,-.43,interior);dash.rotation.x=-.12;
  const seatMat=mat('#171e23',.95);for(const x of [-.43,.43]){box(root,.34,.42,.32,x,1.15,.15,seatMat);box(root,.34,.34,.12,x,1.48,.25,seatMat);}
  root.userData={wheels,steering,spec,bodyMat,dimensions:{width,length,height}};
  return root;
}

export class VehicleController{
 constructor(spec,car){this.spec=spec;this.car=car;this.speed=0;this.heading=0;this.steer=0;this.throttle=0;this.brake=0;this.handbrake=false;this.gear='D';this.rpm=850;this.fuel=86;this.position=car.position;this.manualGear=1;this.lights=false;}
 update(dt,input){const s=this.spec;this.throttle=input.throttle?1:0;this.brake=input.brake?1:0;this.handbrake=!!input.handbrake;const steerInput=(input.left?-1:0)+(input.right?1:0);const steerLimit=THREE.MathUtils.lerp(.62,.22,Math.min(Math.abs(this.speed)/s.max,1));this.steer=THREE.MathUtils.damp(this.steer,steerInput*steerLimit,7,dt);
  const forward=this.speed>=0;let acceleration=0;if(this.throttle){acceleration=forward?s.accel:0;if(!forward)acceleration=s.brake*.65;}if(this.brake){if(this.speed>1)acceleration=-s.brake;else acceleration=-s.accel*.55;}if(this.handbrake)acceleration-=Math.sign(this.speed)*s.brake*1.25;
  const drag=.012*this.speed*Math.abs(this.speed)+.65*Math.sign(this.speed);this.speed+= (acceleration-drag)*dt;this.speed=THREE.MathUtils.clamp(this.speed,-24,s.max/3.6);if(!this.throttle&&!this.brake&&Math.abs(this.speed)<.4)this.speed=0;
  if(input.reverse&&Math.abs(this.speed)<2)this.speed=-Math.min(8,Math.abs(this.speed)+s.accel*.2*dt);
  const speedFactor=Math.min(Math.abs(this.speed)/7,1);this.heading+=this.steer*this.speedFactor*.72*dt*Math.sign(this.speed||1);this.car.rotation.y=this.heading;
  this.car.position.x+=Math.sin(this.heading)*this.speed*dt;this.car.position.z+=Math.cos(this.heading)*this.speed*dt;
  this.rpm=800+Math.abs(this.speed)*105+(this.throttle?800:0);this.rpm=THREE.MathUtils.clamp(this.rpm,800,Math.min(7200,800+this.manualGear*850));
  if(this.speed>0.5)this.gear=this.spec.id==='sport'?'D':'D';else if(this.speed<-.5)this.gear='R';else this.gear=input.reverse?'R':'D';
  this.car.userData.wheels.forEach((w,i)=>{w.rotation.x-=this.speed*dt/0.39;if(i<2)w.rotation.y=this.steer*.5;});this.car.userData.steering.rotation.z=-this.steer*1.4;
  this.fuel=Math.max(0,this.fuel-this.throttle*.000035*dt*60);
 }
 reset(){this.speed=0;this.heading=0;this.car.position.set(0,0,0);this.car.rotation.set(0,0,0);}
}
