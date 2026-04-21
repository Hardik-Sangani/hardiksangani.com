import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";


const createSunglasses = () => {
  const group = new THREE.Group();
  
  // Simple futuristic glasses
  const glassGeo = new THREE.BoxGeometry(0.5, 0.15, 0.2);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x000000,
    emissive: 0x00e5ff,
    emissiveIntensity: 0.5,
    metalness: 1,
    roughness: 0
  });
  
  const glasses = new THREE.Mesh(glassGeo, glassMat);
  group.add(glasses);

  return group;
};

const createHeadphones = () => {
  const group = new THREE.Group();

  // Headband
  const bandGeo = new THREE.TorusGeometry(0.12, 0.015, 16, 50, Math.PI);
  const bandMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.9,
    roughness: 0.1
  });
  const band = new THREE.Mesh(bandGeo, bandMat);
  band.position.set(0, 0.1, 0.02);

  // Ear cups
  const cupGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.04, 32);
  const cupMat = new THREE.MeshStandardMaterial({
    color: 0xeeeeee,
    metalness: 0.5,
    roughness: 0.5,
    emissive: 0x222222
  });
  
  const cupL = new THREE.Mesh(cupGeo, cupMat);
  cupL.rotation.z = Math.PI / 2;
  cupL.position.set(0.13, 0.1, 0.02);
  
  const cupR = new THREE.Mesh(cupGeo, cupMat);
  cupR.rotation.z = Math.PI / 2;
  cupR.position.set(-0.13, 0.1, 0.02);

  // Glowing accents on cups
  const glowGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.042, 32);
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x000000,
    emissive: 0xb27aff,
    emissiveIntensity: 2
  });
  const glowL = new THREE.Mesh(glowGeo, glowMat);
  glowL.rotation.z = Math.PI / 2;
  glowL.position.copy(cupL.position);
  
  const glowR = new THREE.Mesh(glowGeo, glowMat);
  glowR.rotation.z = Math.PI / 2;
  glowR.position.copy(cupR.position);

  group.add(band);
  group.add(cupL);
  group.add(cupR);
  group.add(glowL);
  group.add(glowR);

  return group;
};

const createLayeredClothing = () => {
  const group = new THREE.Group();
  
  // High-tech puffy collar / shoulder wrap that moves with spine
  const collarGeo = new THREE.TorusGeometry(0.15, 0.06, 16, 50);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.9,
    roughness: 0.1,
    metalness: 0.1
  });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, -0.05, 0.02);
  
  // Outer hologram jacket layer (cylinder)
  const jacketGeo = new THREE.CylinderGeometry(0.2, 0.25, 0.4, 32, 1, true);
  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    emissive: 0x88ccff,
    emissiveIntensity: 0.4,
    wireframe: true
  });
  const jacket = new THREE.Mesh(jacketGeo, jacketMat);
  jacket.position.set(0, -0.2, 0.02);

  group.add(collar);
  group.add(jacket);
  
  return group;
};

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  const [character, setChar] = useState<THREE.Object3D | null>(null);
  useEffect(() => {
    if (canvasDiv.current) {
      let rect = canvasDiv.current.getBoundingClientRect();
      let container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = sceneRef.current;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvasDiv.current.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = 1.1;
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: any | null = null;
      let mixer: THREE.AnimationMixer;
      let animationFrameId = 0;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      let progress = setProgress((value) => setLoading(value));
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      loadCharacter().then((gltf) => {
        if (gltf) {
          const animations = setAnimations(gltf);
          hoverDivRef.current && animations.hover(gltf, hoverDivRef.current);
          mixer = animations.mixer;
          let character = gltf.scene;
          setChar(character);
          scene.add(character);
          headBone = character.getObjectByName("spine006") || null;
          if (headBone) {
             const sunglasses = createSunglasses();
             // Adjust sunglasses coordinates based on bone local space
             sunglasses.scale.set(0.4, 0.4, 0.4);
             sunglasses.position.set(0, 0.11, 0.08); // Slight Y offset up from neck pivot, Z offset forward to sit on face
             headBone.add(sunglasses);

             const headphones = createHeadphones();
             headphones.position.set(0, 0.02, 0.05); // Centered over head
             headBone.add(headphones);
          }

          const chestBone = character.getObjectByName("spine004") || character.getObjectByName("spine005");
          if (chestBone) {
             const jacket = createLayeredClothing();
             chestBone.add(jacket);
          }

          screenLight = character.getObjectByName("screenlight") || null;
          progress.loaded().then(() => {
            setTimeout(() => {
              light.turnOnLights();
              animations.startIntro();
            }, 2500);
          });
        }
      });

      const onResize = () => {
        if (character) {
          handleResize(renderer, camera, canvasDiv, character);
        }
      };
      window.addEventListener("resize", onResize);

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      const onTouchMove = (event: TouchEvent) => {
        handleTouchMove(event, (x, y) => (mouse = { x, y }));
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchmove", onTouchMove, {
          passive: true,
        });
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        scene.clear();
        renderer.dispose();
        window.removeEventListener("resize", onResize);
        document.removeEventListener("mousemove", onMouseMove);
        if (canvasDiv.current) {
          canvasDiv.current.removeChild(renderer.domElement);
        }
        if (landingDiv) {
          landingDiv.removeEventListener("touchmove", onTouchMove);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, []);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
