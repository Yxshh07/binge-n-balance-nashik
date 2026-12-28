import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { BranchId, FloorSeat, ZoneType } from '../data/bnbData';

export type CameraPreset = 'isometric' | 'dining' | 'gaming' | 'top';

interface ReserveFloor3DProps {
  branchId: BranchId;
  seats: FloorSeat[];
  selectedSeatId: string;
  activeZone: 'all' | ZoneType;
  onSelectSeat: (seatId: string) => void;
}

const ZONE_HEX: Record<ZoneType, number> = {
  bistro: 0xd95d39,
  peach: 0xe89b74,
  snooker: 0x1e6b52,
  playstation: 0xc8a25a,
  community: 0xa67449,
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { label: string; pos: [number, number, number]; yaw: number }
> = {
  isometric: { label: 'Overview', pos: [0, 7.6, 9.8], yaw: 0.22 },
  dining: { label: 'Bistro Wing', pos: [-2.6, 5.8, 7.8], yaw: 0.38 },
  gaming: { label: 'Snooker & PS5', pos: [2.4, 5.6, 7.6], yaw: -0.32 },
  top: { label: 'Top Plan', pos: [0, 12.2, 2.2], yaw: 0 },
};

export function ReserveFloor3D({
  branchId,
  seats,
  selectedSeatId,
  activeZone,
  onSelectSeat,
}: ReserveFloor3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectedRef = useRef(selectedSeatId);
  const activeZoneRef = useRef(activeZone);
  const onSelectRef = useRef(onSelectSeat);
  const presetRef = useRef<CameraPreset>('isometric');

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [hoveredSeat, setHoveredSeat] = useState<FloorSeat | null>(null);

  useEffect(() => {
    selectedRef.current = selectedSeatId;
  }, [selectedSeatId]);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

  useEffect(() => {
    onSelectRef.current = onSelectSeat;
  }, [onSelectSeat]);

  useEffect(() => {
    setCameraPreset('isometric');
    presetRef.current = 'isometric';
  }, [branchId]);

  const applyPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    presetRef.current = preset;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    const initialAspect = width / height;
    const getAspectScale = (asp: number) => (asp < 1.15 ? Math.min(1.85, 1.32 / Math.max(0.62, asp)) : 1);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const initScale = getAspectScale(initialAspect);
    camera.position.set(
      CAMERA_PRESETS.isometric.pos[0] * initScale,
      CAMERA_PRESETS.isometric.pos[1] * initScale,
      CAMERA_PRESETS.isometric.pos[2] * initScale
    );
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xf6efe4, 0.92);
    scene.add(ambient);

    const warmKey = new THREE.DirectionalLight(0xffcb9e, 2.0);
    warmKey.position.set(-6, 9, 5);
    scene.add(warmKey);

    const coolRim = new THREE.PointLight(0x2a8c6e, 2.4, 22);
    coolRim.position.set(5, 4.5, -2);
    scene.add(coolRim);

    const brassSpot = new THREE.PointLight(0xc8a25a, 1.9, 18);
    brassSpot.position.set(0, 5.5, 4);
    scene.add(brassSpot);

    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    const slabMat = new THREE.MeshStandardMaterial({
      color: 0x26211d,
      roughness: 0.72,
      metalness: 0.1,
    });
    const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.36, 8.4), slabMat);
    floorSlab.position.y = -0.18;
    roomGroup.add(floorSlab);

    const gridHelper = new THREE.GridHelper(9.8, 12, 0x4c433b, 0x322c26);
    gridHelper.position.y = 0.01;
    roomGroup.add(gridHelper);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x3a2f27,
      roughness: 0.84,
      metalness: 0.04,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.4, 2.25, 0.22), wallMat);
    backWall.position.set(0, 1.12, -4.2);
    roomGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.25, 8.4), wallMat);
    leftWall.position.set(-5.2, 1.12, 0);
    roomGroup.add(leftWall);

    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf4a67b,
      emissive: 0xd95d39,
      emissiveIntensity: 0.72,
      roughness: 0.2,
    });
    [-1.9, 1.7].forEach((zPos) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 1.45), windowGlowMat);
      pane.position.set(-5.06, 1.18, zPos);
      roomGroup.add(pane);
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc8a25a,
      metalness: 0.86,
      roughness: 0.24,
    });
    const wallTrim = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.06, 0.06), brassMat);
    wallTrim.position.set(0, 1.98, -4.06);
    roomGroup.add(wallTrim);

    if (branchId === 'makhmalabad') {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.2, 1.1), wallMat);
      pillar.position.set(0.85, 1.1, -3.55);
      roomGroup.add(pillar);
    }

    const barCounter = new THREE.Mesh(
      new THREE.BoxGeometry(branchId === 'makhmalabad' ? 2.6 : 3.4, 0.72, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x3b2f26, roughness: 0.6 })
    );
    barCounter.position.set(-2.6, 0.36, -3.5);
    roomGroup.add(barCounter);

    const barTop = new THREE.Mesh(
      new THREE.BoxGeometry(branchId === 'makhmalabad' ? 2.7 : 3.5, 0.07, 0.92),
      brassMat
    );
    barTop.position.set(-2.6, 0.74, -3.5);
    roomGroup.add(barTop);

    const potMat = new THREE.MeshStandardMaterial({ color: 0xc9b9a6, roughness: 0.8 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f6b4e, roughness: 0.6 });
    [
      [-4.6, -3.5],
      [4.5, -3.5],
      [-4.6, 3.6],
    ].forEach(([px, pz]) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 14), potMat);
      pot.position.set(px, 0.21, pz);
      roomGroup.add(pot);
      const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 1), leafMat);
      foliage.position.set(px, 0.72, pz);
      roomGroup.add(foliage);
    });

    interface SeatNode {
      seat: FloorSeat;
      group: THREE.Group;
      ring: THREE.Mesh;
      beacon: THREE.Mesh;
      hitbox: THREE.Mesh;
      anchor: THREE.Object3D;
    }

    const seatNodes: SeatNode[] = [];
    const hitboxes: THREE.Mesh[] = [];

    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.55 });
    const velvetMat = new THREE.MeshStandardMaterial({ color: 0xd95d39, roughness: 0.75 });
    const peachBoothMat = new THREE.MeshStandardMaterial({ color: 0xe89b74, roughness: 0.65 });
    const baizeMat = new THREE.MeshStandardMaterial({ color: 0x1a5c47, roughness: 0.65 });
    const screenGlowMat = new THREE.MeshStandardMaterial({
      color: 0x7be0c3,
      emissive: 0x246b57,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });

    seats.forEach((seat) => {
      const g = new THREE.Group();
      g.position.set(seat.position[0], 0, seat.position[1]);
      roomGroup.add(g);

      if (seat.zone === 'snooker') {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.16, 2.35), walnutMat);
        frame.position.y = 0.52;
        g.add(frame);

        const felt = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.04, 2.1), baizeMat);
        felt.position.y = 0.61;
        g.add(felt);

        [
          [-0.7, -0.95],
          [0.7, -0.95],
          [-0.7, 0.95],
          [0.7, 0.95],
        ].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.5, 10), walnutMat);
          leg.position.set(lx, 0.25, lz);
          g.add(leg);
        });

        const cue = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 1.55, 8), brassMat);
        cue.rotation.z = Math.PI / 2;
        cue.rotation.y = 0.35;
        cue.position.set(0.1, 0.66, 0.35);
        g.add(cue);

        const redBall = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 14, 14),
          new THREE.MeshStandardMaterial({ color: 0xd94336, roughness: 0.15 })
        );
        redBall.position.set(-0.2, 0.66, -0.35);
        g.add(redBall);

        const whiteBall = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 14, 14),
          new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.1 })
        );
        whiteBall.position.set(0.22, 0.66, 0.45);
        g.add(whiteBall);

        const lampBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.22), brassMat);
        lampBar.position.set(0, 1.95, 0);
        g.add(lampBar);
      } else if (seat.zone === 'playstation') {
        const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.35, 0.85), velvetMat);
        sofaBase.position.set(0, 0.2, 0.38);
        g.add(sofaBase);

        const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 0.22), velvetMat);
        sofaBack.position.set(0, 0.42, 0.72);
        g.add(sofaBack);

        const consoleTable = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.22, 0.5), walnutMat);
        consoleTable.position.set(0, 0.14, -0.25);
        g.add(consoleTable);

        const tvStand = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.92, 0.1), slabMat);
        tvStand.position.set(0, 0.65, -0.95);
        g.add(tvStand);

        const tvScreen = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.76, 0.04), screenGlowMat);
        tvScreen.position.set(0, 0.67, -0.89);
        g.add(tvScreen);
      } else if (seat.zone === 'community') {
        const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.15), walnutMat);
        tableTop.position.y = 0.55;
        g.add(tableTop);

        const tableLeg = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 0.35), slabMat);
        tableLeg.position.y = 0.25;
        g.add(tableLeg);

        [-0.75, 0, 0.75].forEach((sx) => {
          [-0.76, 0.76].forEach((sz) => {
            const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.36, 14), peachBoothMat);
            stool.position.set(sx, 0.18, sz);
            g.add(stool);
          });
        });
      } else if (seat.zone === 'peach') {
        const roundTable = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.07, 24), peachBoothMat);
        roundTable.position.y = 0.54;
        g.add(roundTable);

        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.5, 16), brassMat);
        stem.position.y = 0.25;
        g.add(stem);

        [-0.65, 0.65].forEach((cz) => {
          const chair = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.38, 16), velvetMat);
          chair.position.set(0, 0.19, cz);
          g.add(chair);
        });
      } else {
        const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 0.9), walnutMat);
        tableTop.position.y = 0.54;
        g.add(tableTop);

        const tablePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 0.5, 14), slabMat);
        tablePedestal.position.y = 0.25;
        g.add(tablePedestal);

        const boothA = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 0.45), velvetMat);
        boothA.position.set(0, 0.24, -0.68);
        g.add(boothA);

        const boothB = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 0.45), velvetMat);
        boothB.position.set(0, 0.24, 0.68);
        g.add(boothB);
      }

      const zoneColor = ZONE_HEX[seat.zone];
      const ringMat = new THREE.MeshBasicMaterial({
        color: zoneColor,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      });
      const ringRadius = seat.zone === 'snooker' || seat.zone === 'community' ? 1.4 : 1.05;
      const ring = new THREE.Mesh(new THREE.RingGeometry(ringRadius - 0.1, ringRadius, 36), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.03;
      g.add(ring);

      const beaconMat = new THREE.MeshStandardMaterial({
        color: zoneColor,
        emissive: zoneColor,
        emissiveIntensity: 0.75,
        metalness: 0.3,
        roughness: 0.2,
      });
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), beaconMat);
      beacon.position.y = 1.28;
      g.add(beacon);

      const anchor = new THREE.Object3D();
      anchor.position.set(0, 1.55, 0);
      g.add(anchor);

      const hitbox = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 1.8, 2.2),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitbox.position.y = 0.7;
      hitbox.userData = { seatId: seat.id };
      g.add(hitbox);
      hitboxes.push(hitbox);

      seatNodes.push({ seat, group: g, ring, beacon, hitbox, anchor });
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-99, -99);
    let currentAspectScale = initScale;
    const targetCamPos = new THREE.Vector3(
      CAMERA_PRESETS.isometric.pos[0] * initScale,
      CAMERA_PRESETS.isometric.pos[1] * initScale,
      CAMERA_PRESETS.isometric.pos[2] * initScale
    );
    const lookTarget = new THREE.Vector3(0, 0.15, 0);
    let lastAppliedPreset: CameraPreset = 'isometric';
    let isDragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let targetYaw = CAMERA_PRESETS.isometric.yaw;
    let currentYaw = CAMERA_PRESETS.isometric.yaw;
    let hoveredId: string | null = null;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevX;
        dragDistance += Math.abs(dx);
        targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.006, -0.85, 0.85);
        prevX = e.clientX;
      }

      if (e.pointerType !== 'touch') {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(hitboxes, false);
        if (hits.length > 0) {
          const sid = hits[0].object.userData.seatId as string;
          if (hoveredId !== sid) {
            hoveredId = sid;
            const found = seats.find((s) => s.id === sid) || null;
            setHoveredSeat(found);
          }
          container.style.cursor = 'pointer';
        } else {
          if (hoveredId !== null) {
            hoveredId = null;
            setHoveredSeat(null);
          }
          container.style.cursor = isDragging ? 'grabbing' : 'grab';
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 10) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(hitboxes, false);
        if (hits.length > 0) {
          const sid = hits[0].object.userData.seatId as string;
          onSelectRef.current(sid);
        }
      }
      isDragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        const asp = w / h;
        currentAspectScale = getAspectScale(asp);
        const p = CAMERA_PRESETS[presetRef.current];
        targetCamPos.set(
          p.pos[0] * currentAspectScale,
          p.pos[1] * currentAspectScale,
          p.pos[2] * currentAspectScale
        );
        camera.aspect = asp;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (presetRef.current !== lastAppliedPreset) {
        lastAppliedPreset = presetRef.current;
        const p = CAMERA_PRESETS[lastAppliedPreset];
        targetCamPos.set(
          p.pos[0] * currentAspectScale,
          p.pos[1] * currentAspectScale,
          p.pos[2] * currentAspectScale
        );
        targetYaw = p.yaw;
      }

      camera.position.lerp(targetCamPos, 0.08);
      camera.lookAt(lookTarget);

      currentYaw += (targetYaw - currentYaw) * 0.08;
      roomGroup.rotation.y = currentYaw;
      roomGroup.updateMatrixWorld();

      const viewW = container.clientWidth;
      const viewH = container.clientHeight;
      const zoneFilter = activeZoneRef.current;

      seatNodes.forEach(({ seat, group, ring, beacon, anchor }) => {
        const isSelected = seat.id === selectedRef.current;
        const isHovered = seat.id === hoveredId;
        const matchesZone = zoneFilter === 'all' || seat.zone === zoneFilter;

        const targetY = isSelected ? 0.22 : isHovered ? 0.12 : 0;
        group.position.y += (targetY - group.position.y) * 0.14;

        const ringMat = ring.material as THREE.MeshBasicMaterial;
        ringMat.opacity = isSelected
          ? 0.95
          : isHovered
          ? 0.72
          : matchesZone
          ? 0.3
          : 0.08;

        const targetScale = isSelected ? 1.12 + Math.sin(t * 4) * 0.04 : isHovered ? 1.06 : 1;
        ring.scale.setScalar(targetScale);

        beacon.rotation.y = t * (isSelected ? 2.4 : 0.9);
        beacon.position.y = (isSelected ? 1.5 : 1.24) + Math.sin(t * 2.5 + seat.position[0]) * 0.06;
        beacon.scale.setScalar(isSelected ? 1.45 : isHovered ? 1.2 : matchesZone ? 0.9 : 0.5);

        const btn = labelRefs.current[seat.id];
        if (btn && viewW > 0 && viewH > 0) {
          anchor.getWorldPosition(projVec);
          projVec.project(camera);
          const rawX = (projVec.x * 0.5 + 0.5) * viewW;
          const rawY = (-projVec.y * 0.5 + 0.5) * viewH;
          const padX = Math.min(44, viewW * 0.13);
          const clampedX = Math.max(padX, Math.min(viewW - padX, rawX));
          const clampedY = Math.max(30, Math.min(viewH - 10, rawY));
          btn.style.transform = `translate(-50%, -100%) translate(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px)`;
          btn.style.opacity = matchesZone || isSelected ? '1' : '0.32';
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (el.parentNode === container) {
        container.removeChild(el);
      }
      renderer.dispose();
    };
  }, [branchId, seats]);

  return (
    <div className="w-full rounded-3xl overflow-hidden bg-[#161412] border border-[#c8a25a]/30 shadow-2xl flex flex-col">
      {/* Dedicated Top Bezel: Title + Camera Presets (Never overlaps 3D pins!) */}
      <div className="px-3.5 sm:px-4 py-3 bg-[#141210] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[10px] sm:text-[11px] font-mono-code uppercase tracking-wider text-[#f4efe6] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2a9d7c] animate-pulse" />
          Live 3D Floor Explorer
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/12">
          {(Object.keys(CAMERA_PRESETS) as CameraPreset[])
            .filter((pKey) => branchId === 'makhmalabad' || pKey !== 'gaming')
            .map((pKey) => (
              <button
                key={pKey}
                type="button"
                onClick={() => applyPreset(pKey)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-mono-code transition cursor-pointer whitespace-nowrap ${
                  cameraPreset === pKey
                    ? 'bg-[#c8a25a] text-[#141210] font-semibold'
                    : 'text-[#f4efe6]/75 hover:text-[#f4efe6]'
                }`}
              >
                {CAMERA_PRESETS[pKey].label}
              </button>
            ))}
        </div>
      </div>

      {/* Unobstructed 3D Canvas + Clamped Projected Pins */}
      <div className="relative w-full h-[330px] sm:h-[420px]">
        <div ref={mountRef} className="w-full h-full" />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {seats.map((seat) => {
            const isSelected = seat.id === selectedSeatId;
            return (
              <button
                key={seat.id}
                ref={(el) => {
                  labelRefs.current[seat.id] = el;
                }}
                type="button"
                onClick={() => onSelectSeat(seat.id)}
                className={`pointer-events-auto absolute top-0 left-0 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-mono-code tracking-tight whitespace-nowrap transition-colors shadow-lg border cursor-pointer ${
                  isSelected
                    ? 'bg-[#d95d39] text-[#f4efe6] border-[#f4efe6]/75 font-semibold z-20'
                    : 'bg-[#141210]/90 text-[#f4efe6]/90 border-[#c8a25a]/45 hover:bg-[#1a4d3e] z-10'
                }`}
              >
                {seat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Desktop Hover Inspector */}
        {hoveredSeat && (
          <div className="pointer-events-none hidden sm:block absolute bottom-3 left-3 max-w-xs px-4 py-3 rounded-2xl bg-[#141210]/92 backdrop-blur-md border border-[#c8a25a]/45 text-[#f4efe6] shadow-xl z-30">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display font-bold text-sm text-[#f4efe6]">
                {hoveredSeat.label}
              </span>
              <span className="font-mono-code text-[11px] px-2 py-0.5 rounded-full bg-[#d95d39]/25 text-[#f1a988] whitespace-nowrap">
                {hoveredSeat.capacity}
              </span>
            </div>
            <p className="text-xs text-[#f4efe6]/70 mt-1">{hoveredSeat.vibeNote}</p>
          </div>
        )}
      </div>

      {/* Dedicated Bottom Bezel Legend (Never covers or collides with 3D tables!) */}
      <div className="px-3.5 sm:px-4 py-2.5 bg-[#141210] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-code text-[#f4efe6]/75">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="flex items-center gap-1.5">
            <i className="w-2 h-2 rounded-full bg-[#d95d39]" /> Bistro
          </span>
          <span className="flex items-center gap-1.5">
            <i className="w-2 h-2 rounded-full bg-[#e89b74]" /> Peach Nook
          </span>
          {branchId === 'makhmalabad' && (
            <>
              <span className="flex items-center gap-1.5">
                <i className="w-2 h-2 rounded-full bg-[#1e6b52]" /> Snooker
              </span>
              <span className="flex items-center gap-1.5">
                <i className="w-2 h-2 rounded-full bg-[#c8a25a]" /> PS5 Pod
              </span>
            </>
          )}
        </div>
        <span className="text-[#f4efe6]/55">Tap any pin or drag to orbit</span>
      </div>
    </div>
  );
}
