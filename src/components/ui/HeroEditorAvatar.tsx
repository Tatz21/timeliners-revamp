"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export function HeroEditorAvatar() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(2.3, 1.85, 3.6);
    camera.lookAt(0, 0.55, 0);

    // Renderer (transparent so Liquid Glass & ambient orbs shine through)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting: Cinema 3-Point + Monitor Glow
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambientLight);

    const monitorLight = new THREE.PointLight(0xfbbf24, 3.8, 7);
    monitorLight.position.set(0, 1.15, -0.35);
    scene.add(monitorLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 2.6);
    rimLight.position.set(-2.5, 2.8, -2.5);
    scene.add(rimLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.5);
    keyLight.position.set(2.8, 3.2, 2.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Root Group (rotatable by user drag)
    const studioGroup = new THREE.Group();
    studioGroup.position.y = -0.35;
    scene.add(studioGroup);

    // Materials
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x161622,
      roughness: 0.4,
      metalness: 0.35,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x242436,
      roughness: 0.3,
      metalness: 0.75,
    });
    const hoodieMat = new THREE.MeshStandardMaterial({
      color: 0x4338ca,
      roughness: 0.65,
      metalness: 0.08,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xe6b18a,
      roughness: 0.52,
      metalness: 0.04,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x181524,
      roughness: 0.7,
      metalness: 0.1,
    });
    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.1,
      roughness: 0.25,
    });

    // 1. STUDIO DESK
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.1, 1.35),
      deskMat
    );
    desk.position.set(0, 0.5, -0.15);
    desk.receiveShadow = true;
    studioGroup.add(desk);

    // Desk Legs
    const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.9, 16);
    [
      [-1.18, 0.05, -0.7],
      [1.18, 0.05, -0.7],
      [-1.18, 0.05, 0.4],
      [1.18, 0.05, 0.4],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, darkMetalMat);
      leg.position.set(x, y, z);
      studioGroup.add(leg);
    });

    // 2. ULTRAWIDE MONITOR + LIVE ANIMATED CANVAS TEXTURE
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 512;
    screenCanvas.height = 256;
    const ctx = screenCanvas.getContext("2d");
    const screenTexture = new THREE.CanvasTexture(screenCanvas);

    const monitorFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.82, 0.06),
      darkMetalMat
    );
    monitorFrame.position.set(0, 1.12, -0.52);
    studioGroup.add(monitorFrame);

    const monitorScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.62, 0.74),
      new THREE.MeshBasicMaterial({ map: screenTexture })
    );
    monitorScreen.position.set(0, 1.12, -0.488);
    studioGroup.add(monitorScreen);

    const monitorStand = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.3, 0.08),
      darkMetalMat
    );
    monitorStand.position.set(0, 0.68, -0.55);
    studioGroup.add(monitorStand);

    const monitorBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.03, 0.25),
      darkMetalMat
    );
    monitorBase.position.set(0, 0.56, -0.52);
    studioGroup.add(monitorBase);

    // Studio Speakers flanking Monitor
    [-1.06, 1.06].forEach((x) => {
      const speaker = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.38, 0.22),
        darkMetalMat
      );
      speaker.position.set(x, 0.74, -0.46);
      speaker.rotation.y = x < 0 ? 0.22 : -0.22;
      studioGroup.add(speaker);

      const woofer = new THREE.Mesh(
        new THREE.TorusGeometry(0.065, 0.012, 12, 24),
        amberGlowMat
      );
      woofer.position.set(x + (x < 0 ? 0.02 : -0.02), 0.71, -0.345);
      woofer.rotation.y = x < 0 ? 0.22 : -0.22;
      studioGroup.add(woofer);
    });

    // Keyboard & Mouse
    const keyboard = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.03, 0.24),
      darkMetalMat
    );
    keyboard.position.set(-0.08, 0.565, -0.04);
    studioGroup.add(keyboard);

    const kbGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.012, 0.18),
      amberGlowMat
    );
    kbGlow.position.set(-0.08, 0.578, -0.04);
    studioGroup.add(kbGlow);

    const mouse = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.045, 0.06, 8, 16),
      darkMetalMat
    );
    mouse.rotation.x = Math.PI / 2;
    mouse.position.set(0.44, 0.57, -0.02);
    studioGroup.add(mouse);

    // 3. STUDIO CHAIR
    const chairSeat = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.09, 0.56),
      darkMetalMat
    );
    chairSeat.position.set(0, 0.34, 0.58);
    studioGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.78, 0.09),
      darkMetalMat
    );
    chairBack.position.set(0, 0.78, 0.84);
    chairBack.rotation.x = -0.08;
    studioGroup.add(chairBack);

    const chairPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.34, 16),
      darkMetalMat
    );
    chairPost.position.set(0, 0.17, 0.58);
    studioGroup.add(chairPost);

    // 4. 3D STYLIZED EDITOR CHARACTER
    const character = new THREE.Group();
    character.position.set(0, 0.42, 0.48);
    studioGroup.add(character);

    // Hoodie Torso
    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.34, 16, 24),
      hoodieMat
    );
    torso.position.set(0, 0.32, 0);
    torso.castShadow = true;
    character.add(torso);

    // Head Group (for subtle head nod/look animation)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.76, -0.03);
    character.add(headGroup);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 32, 32),
      skinMat
    );
    head.castShadow = true;
    headGroup.add(head);

    // Stylized 3D Hair Cap + Front Tuft
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.242, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hairCap.rotation.x = 0.25;
    hairCap.position.set(0, 0.02, 0.01);
    headGroup.add(hairCap);

    const hairTuft = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.08, 0.14, 12, 16),
      hairMat
    );
    hairTuft.rotation.z = 1.1;
    hairTuft.rotation.x = -0.3;
    hairTuft.position.set(-0.04, 0.19, -0.15);
    headGroup.add(hairTuft);

    // Eyes & Stylish Glasses Facing the Monitor (-Z)
    [-0.075, 0.075].forEach((x) => {
      const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x111118 })
      );
      eye.position.set(x, -0.01, -0.215);
      headGroup.add(eye);

      const lensRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.052, 0.008, 12, 24),
        cyanGlowMat
      );
      lensRing.position.set(x, -0.01, -0.228);
      headGroup.add(lensRing);
    });

    // 3D Over-Ear Studio Headphones
    const headband = new THREE.Mesh(
      new THREE.TorusGeometry(0.25, 0.024, 14, 32, Math.PI),
      darkMetalMat
    );
    headband.rotation.y = Math.PI / 2;
    headband.position.set(0, 0.03, 0);
    headGroup.add(headband);

    [-0.245, 0.245].forEach((x) => {
      const earcup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.055, 24),
        darkMetalMat
      );
      earcup.rotation.z = Math.PI / 2;
      earcup.position.set(x, 0.0, 0);
      headGroup.add(earcup);

      const cupLed = new THREE.Mesh(
        new THREE.TorusGeometry(0.058, 0.01, 10, 24),
        amberGlowMat
      );
      cupLed.rotation.y = Math.PI / 2;
      cupLed.position.set(x + (x < 0 ? -0.03 : 0.03), 0, 0);
      headGroup.add(cupLed);
    });

    // Articulated Arms & Hands Reaching for Keyboard & Mouse
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.26, 0.44, -0.02);
    character.add(leftArm);

    const leftForearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.34, 12, 16),
      hoodieMat
    );
    leftForearm.rotation.x = 1.25;
    leftForearm.rotation.z = -0.22;
    leftForearm.position.set(0.04, -0.14, -0.2);
    leftArm.add(leftForearm);

    const leftHand = new THREE.Mesh(
      new THREE.SphereGeometry(0.058, 16, 16),
      skinMat
    );
    leftHand.position.set(0.09, -0.24, -0.38);
    leftArm.add(leftHand);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.26, 0.44, -0.02);
    character.add(rightArm);

    const rightForearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.065, 0.36, 12, 16),
      hoodieMat
    );
    rightForearm.rotation.x = 1.22;
    rightForearm.rotation.z = 0.25;
    rightForearm.position.set(0.06, -0.14, -0.22);
    rightArm.add(rightForearm);

    const rightHand = new THREE.Mesh(
      new THREE.SphereGeometry(0.058, 16, 16),
      skinMat
    );
    rightHand.position.set(0.16, -0.25, -0.46);
    rightArm.add(rightHand);

    // Interactive Pointer Drag Rotation
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.38;
    let targetRotX = 0.08;
    studioGroup.rotation.y = targetRotY;
    studioGroup.rotation.x = targetRotX;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.01;
      targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + dy * 0.006));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const drawMonitorScreen = (t: number) => {
      if (!ctx) return;
      ctx.fillStyle = "#090910";
      ctx.fillRect(0, 0, 512, 256);

      // Video preview box
      ctx.fillStyle = "#141422";
      ctx.fillRect(18, 16, 300, 140);

      // Animated cinema glow inside preview
      const grad = ctx.createRadialGradient(
        168 + Math.sin(t) * 40,
        86,
        10,
        168,
        86,
        120
      );
      grad.addColorStop(0, "rgba(251, 191, 36, 0.85)");
      grad.addColorStop(0.5, "rgba(99, 102, 241, 0.45)");
      grad.addColorStop(1, "rgba(9, 9, 16, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(18, 16, 300, 140);

      // Color wheels panel on right
      ctx.fillStyle = "#11111a";
      ctx.fillRect(332, 16, 162, 140);
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(378, 62, 24, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#22d3ee";
      ctx.beginPath();
      ctx.arc(446, 62, 24, 0, Math.PI * 2);
      ctx.stroke();

      // Timeline tracks
      ctx.fillStyle = "#0f0f18";
      ctx.fillRect(18, 168, 476, 72);

      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(26, 178, 130, 18);
      ctx.fillStyle = "#6366f1";
      ctx.fillRect(164, 178, 180, 18);
      ctx.fillStyle = "#06b6d4";
      ctx.fillRect(352, 178, 132, 18);

      ctx.fillStyle = "#10b981";
      ctx.fillRect(26, 206, 210, 14);
      ctx.fillStyle = "#a78bfa";
      ctx.fillRect(244, 206, 220, 14);

      // Moving Playhead
      const playX = 26 + ((t * 55) % 456);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(playX, 168);
      ctx.lineTo(playX, 240);
      ctx.stroke();

      screenTexture.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Subtle idle sway when not dragging
      if (!isDragging) {
        targetRotY += Math.sin(t * 0.45) * 0.0008;
      }

      studioGroup.rotation.y += (targetRotY - studioGroup.rotation.y) * 0.08;
      studioGroup.rotation.x += (targetRotX - studioGroup.rotation.x) * 0.08;

      // Character breathing & editing motion
      torso.position.y = 0.32 + Math.sin(t * 2.2) * 0.008;
      headGroup.rotation.y = Math.sin(t * 1.1) * 0.06;
      headGroup.rotation.x = Math.sin(t * 1.8) * 0.03;

      // Typing & Mouse motion
      leftArm.position.y = 0.44 + Math.sin(t * 7.5) * 0.012;
      rightArm.position.x = 0.26 + Math.sin(t * 2.6) * 0.025;
      mouse.position.x = 0.44 + Math.sin(t * 2.6) * 0.025;

      drawMonitorScreen(t);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      screenTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <LiquidGlassCard
      spotlightColor="rgba(245, 158, 11, 0.16)"
      className="p-2 sm:p-3"
    >
      <div
        ref={mountRef}
        className="h-[360px] w-full sm:h-[420px] touch-none"
      />
    </LiquidGlassCard>
  );
}
