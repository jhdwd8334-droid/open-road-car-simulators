import * as THREE from 'three';
const mat=(c,r=.9,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function addBox(parent,w,h,d,x,y,z,material){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function makeBuilding(scene,x,z,w,d,h,color){const g=new THREE.Group();g.position.set(x,0,z);const wall=mat(color,.92),roof=mat('#343b3e'),window=mat('#263d4b',.25,.3);addBox(g,w,h,d,0,h/2,0,wall);addBox(g,w+0.12,.18,d+.12,0,h+.08,0,roof);for(let y=1.3;y<h-.5;y+=1.5)for(let xx=-w/2+.55;xx<w/2-.25;xx+=1.1){addBox(g,.55,.65,.035,xx,y,-d/2-.02,window);addBox(g,.55,.65,.035,xx,y,d/2+.02,window);}scene.add(g);}
function makeTree(scene,x,z,scale=1){const g=new THREE.Group();g.position.set(x,0,z);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12*scale,.2*scale,1.6*scale,7),mat('#59432f'));trunk.position.y=.8*scale;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.0-i*.13)*scale,1),mat(i%2?'#315d43':'#3c704b'));crown.position.set((i-1)*.25*scale,(1.8+i*.48)*scale,0);crown.castShadow=true;g.add(crown);}scene.add(g);}
export function createWorld(scene){
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),mat('#536a50'));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
 const asphalt=mat('#30383d',.95),line=mat('#e8e4ce'),edge=mat('#b8b8a8');
 // Main highway running north-south and a cross-town connector
 const road1=new THREE.Mesh(new THREE.PlaneGeometry(18,1400),asphalt);road1.rotation.x=-Math.PI/2;road1.position.y=.015;scene.add(road1);
 const road2=new THREE.Mesh(new THREE.PlaneGeometry(1100,15),asphalt);road2.rotation.x=-Math.PI/2;road2.position.y=.018;scene.add(road2);
 for(let z=-680;z<700;z+=18){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.18,8),line);dash.rotation.x=-Math.PI/2;dash.position.set(0,.03,z);scene.add(dash);}
 for(const x of [-8.6,8.6]){const e=new THREE.Mesh(new THREE.PlaneGeometry(.18,1400),edge);e.rotation.x=-Math.PI/2;e.position.set(x,.025,0);scene.add(e);}
 for(let x=-420;x<=420;x+=210){if(Math.abs(x)<50)continue;const side=x<0?-1:1;for(let z=-360;z<=360;z+=180){if(Math.abs(z)<65)continue;const w=18+Math.random()*12,d=18+Math.random()*14,h=5+Math.random()*13;makeBuilding(scene,x+(Math.random()-.5)*18,z+(Math.random()-.5)*18,w,d,h,['#b9a98d','#9dada9','#c2b9a6','#8e9e9b'][Math.floor(Math.random()*4)]);}}
 // Distant hills
 for(let i=0;i<45;i++){const x=(Math.random()-.5)*1500,z=-720-Math.random()*260;const hill=new THREE.Mesh(new THREE.ConeGeometry(55+Math.random()*70,100+Math.random()*150,7),mat(i%2?'#506c50':'#405c47'));hill.position.set(x,30,z);hill.rotation.z=(Math.random()-.5)*.2;scene.add(hill);}
 for(let i=0;i<95;i){let x,z;if(Math.random()<.5){x=(Math.random()-.5)*90;z=(Math.random()-.5)*1200;}else{x=(Math.random()-.5)*1200;z=(Math.random()-.5)*90;}if(Math.abs(x)<12||Math.abs(z)<12)continue;makeTree(scene,x,z,.7+Math.random()*.7);}
 // Roadside kiosks and fuel station
 for(const side of [-1,1]){const shop=new THREE.Group();shop.position.set(side*17,0,-75);addBox(shop,9,3.5,7,0,1.75,0,mat('#c6a77c'));addBox(shop,9.5,.3,7.5,0,3.65,0,mat('#8f4537'));addBox(shop,9.2,.6,.15,0,2.7,-3.6,mat('#e7d8b7'));scene.add(shop);}
 const station=new THREE.Group();station.position.set(25,0,70);addBox(station,18,.4,12,0,.2,0,mat('#b7b7ad'));addBox(station,18,.5,12,0,4,0,mat('#d5d9d4'));for(let x of [-5,5]){addBox(station,.4,4,.4,x,2,0,mat('#d7d9d3'));addBox(station,2,2,1.5,x,1,-4,mat('#c74435'));}scene.add(station);
 // Street lamps
 for(let z=-550;z<560;z+=110)for(let side of [-1,1]){const pole=new THREE.Group();pole.position.set(side*11,0,z);addBox(pole,.12,5,.12,0,2.5,0,mat('#515b60'));addBox(pole,1.2,.12,.12,-side*.5,4.9,0,mat('#515b60'));const bulb=new THREE.Mesh(new THREE.SphereGeometry(.13,8,8),new THREE.MeshStandardMaterial({color:'#fff0c4',emissive:'#fff0c4',emissiveIntensity:.5}));bulb.position.set(-side,4.8,0);pole.add(bulb);scene.add(pole);}
 return {roadWidth:18};
}
