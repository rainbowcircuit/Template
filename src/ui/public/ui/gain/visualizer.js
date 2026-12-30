import { html, css, LitElement } from "lit";
import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';


export class VoiceVisualizer extends LitElement
{
    constructor(){
        super();
    }

    firstUpdated(){
        const canvas = this.shadowRoot.getElementById('visualizer');
        const width = canvas.width, height = canvas.height;
        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0x212121)
        const camera = new THREE.OrthographicCamera(-2, 2, -2, 2, 0.1, 100);
        camera.position.z = 5;
        let phasor = 0;
        let env = 1;
        class Curve extends THREE.Curve {
            getPoint(t, target = new THREE.Vector3()) {
                const envelope = Math.pow(env, 4)
                const mod = Math.sin(t * Math.PI * 20) * envelope * 0.05

                const phase = phasor * Math.PI * 2// + mod;
                const x = Math.sin(phase + t * Math.PI * 12 * 0.85) + mod
                const y = Math.cos(phase + t * Math.PI * 10 * 0.85) + mod
                const z = Math.cos(phase + t * Math.PI * 2 * 0.85) + mod
                return target.set(x, y, z);
            }
        }

        const points = new Curve().getPoints(512);
        const geometry = new LineGeometry();
        geometry.setPositions(points.flatMap(p => [p.x, p.y, p.z]));

        // color
        const start = new THREE.Color(0x929178);
        const end = new THREE.Color(0x212121);
        const c = new THREE.Color();
        const colors = [];
        for (let i = 0; i <= 512; i++) {
            const norm = (i / 512)
            c.lerpColors(start, end, norm);
            colors.push(c.r, c.g, c.b);
        }
        geometry.setColors(colors);

        const material = new LineMaterial({
            color: 0xffffff, // keep white so the gradient isn't tinted
            linewidth: 3,
            vertexColors: true,
        });

        

        const line = new Line2(geometry, material);
        line.frustumCulled = false;
        scene.add(line);

        const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(400, 400);

        const curve = new Curve();

        

        const tick = () => {
            phasor += 0.01;
            if (phasor >= 1) phasor -= 1.0;

            env -= 0.01;
            if (env <= 0) env += 1 
            geometry.setPositions(curve.getPoints(512).flatMap(p => [p.x, p.y, p.z]));
          //  line.rotation.y += 0.01

            renderer.render(scene, camera);
            requestAnimationFrame(tick)
        }
        tick()

    }

    render(){
        return html`
            <div>
                <canvas id="visualizer" width="400" height="400"></canvas>
            </div>
        `
    }
}

customElements.define('voice-visualizer', VoiceVisualizer);
