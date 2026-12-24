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
        const scene = new THREE.Scene()
        scene.background = new THREE.Color("black")
        const camera = new THREE.PerspectiveCamera(45, 1)
        camera.position.z = 40;


        class FMCurve extends THREE.Curve {
            getPoint(t, target = new THREE.Vector3()) {
                const x = Math.sin(t * Math.PI * 6) * 10
                const y = Math.cos(t * Math.PI * 10) * 10
                const z = Math.cos(t * Math.PI * 4) * 10
                return target.set(x, y, z);
            }
        }
        const points = new FMCurve().getPoints(500);
        const geometry = new LineGeometry();
        geometry.setPositions(points.flatMap(p => [p.x, p.y, p.z]));

        const material = new LineMaterial({
            color: 0xffffff,
            linewidth: 5, // in pixels
        });

        const line = new Line2(geometry, material);
        scene.add(line);

        const renderer = new THREE.WebGLRenderer({ antialias: true, canvas });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(200, 400);


        const tick = () => {
            line.rotation.y += 0.005
            renderer.render(scene, camera);
            requestAnimationFrame(tick)
        }
        tick()

    }

    render(){
        return html`
            <div>
                <canvas id="visualizer" width="200" height="400"></canvas>
            </div>
        `
    }
}

customElements.define('voice-visualizer', VoiceVisualizer);
