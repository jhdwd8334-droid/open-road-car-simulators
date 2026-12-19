import * as THREE from 'three';
const paint=['#d6dce0','#9b4238','#586e83','#b9a36d','#263b35'];
export class TrafficSystem{
 constructor(scene,count=12){this.cars=[];const geo=new THREE.BoxGeometry(1.7,.8,3.5);for(let i=0;i<count;i++){const color=new THREE.MeshStandardMaterial({color:paint[i%paint.length],roughness:.4,metalness:.3});const mesh=new THREE.Mesh(geo,color);mesh.position.set(i%2?4.5:-4.5,.52,-500+i*85);mesh.castShadow=true;scene.add(mesh);const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.35,.55,1.65),new THREE.MeshStandardMaterial({color:'#233847',roughness:.2,metalness:.2}));cabin.position.y=.62;mesh.add(cabin);this.cars.push({mesh,speed:12+(i%5)*3,lane:i%2?4.5:-4.5,phase:i%4});}}
 update(dt,player){for(const c of this.cars){c.mesh.position.z+=c.speed*dt;if(c.mesh.position.z>650)c.mesh.position.z=-650;if(c.mesh.position.z<player.position.z-120)c.mesh.position.z=player.position.z+350;c.mesh.rotation.y=0;const dx=c.mesh.position.x-player.position.x,dz=c.mesh.position.z-player.position.z;if(Math.abs(dx)<2.2&&Math.abs(dz)<5){c.mesh.position.z+=Math.sign(dz||1)*10;}}}
 setDensity(level){const n=level==='low'?5:level==='high'?18:12;this.cars.forEach((c,i)=>c.mesh.visible=i<n);}
}
