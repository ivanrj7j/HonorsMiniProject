import p5 from "p5";
import Cube from "./cube";
import Vec3D from "./vector/Vec3D";

const SCREEN_SIZE = 600;

const cube = new Cube(new Vec3D(SCREEN_SIZE / 2, SCREEN_SIZE / 2, SCREEN_SIZE), SCREEN_SIZE / 5);
const colors = [
    [255, 0, 0], // back
    [0, 255, 0], // front
    [0, 0, 255], // bottom
    [0, 255, 255], // top
    [255, 0, 255], // left
    [255, 255, 0] //right
];

const sketch = (p: p5) => {
    p.setup = () => {
        p.createCanvas(SCREEN_SIZE, SCREEN_SIZE);
    };


    let rotation = 0;
    let rotationRate = 5e-3;

    p.draw = () => {
        p.background(127);
        p.fill(255, 255, 255);

        const translation = new Vec3D(0, SCREEN_SIZE*Math.sin(rotation)/4, 0);
        const c = cube.rotate(rotation, 'z').rotate(rotation, 'y').rotate(rotation, 'x').translate(translation);
        const vertices = c.projectedVertices();
        const faces = c.getFaces();
        const faceNormals = faces.map((face) => c.getFaceNormal(face));
        const cameraVector = new Vec3D(0, 0, -1);
        
        for (let j = 0; j < faceNormals.length; j++) {
            if (faceNormals[j].dot(cameraVector) > 0) {
                p.beginShape();
                p.fill(colors[j][0], colors[j][1], colors[j][2]);
                for (const index of faces[j]) {
                    p.vertex(vertices[index].x, vertices[index].y);
                }
                p.endShape(p5.CLOSE);
            }
        }

        for (let i = 0; i < vertices.length; i++) {
            const v = vertices[i];
            if (v) p.circle(v.x, v.y, 5);

            const neighbors = c.getNeighbors(i);
            neighbors.forEach((x) => {
                p.line(v.x, v.y, vertices[x].x, vertices[x].y);
            })
        }

        rotation += rotationRate;
    };
};


new p5(sketch);