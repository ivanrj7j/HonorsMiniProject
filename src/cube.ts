import Vec3D from './vector/Vec3D';

export default class Cube {
    size: number;
    center: Vec3D;

    vertices: Vec3D[] = [];

    constructor(center: Vec3D, size: number) {
        this.size = size;
        this.center = center;
        this.vertices = [];
        const s = size / 2;
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
                for (let k = 0; k < 2; k++) {
                    const x = i ? s : -s;
                    const y = j ? s : -s;
                    const z = k ? s : -s;

                    this.vertices.push(center.add(new Vec3D(x, y, z)));
                }
            }
        }
    }

    copy() {
        const center = new Vec3D(this.center.x, this.center.y, this.center.z);
        const cube = new Cube(center, this.size);

        for (let i = 0; i < this.vertices.length; i++) {
            const vertex = new Vec3D(this.vertices[i].x, this.vertices[i].y, this.vertices[i].z);
            cube.vertices[i] = vertex;
        }

        return cube;
    }

    translate(t: Vec3D) {
        const cube = this.copy();
        cube.center = cube.center.translate(t);
        for (let i = 0; i < cube.vertices.length; i++) {
            cube.vertices[i] = cube.vertices[i].translate(t);
        }

        return cube;
    }

    rotate(angle: number, axis: 'x' | 'y' | 'z') {
        const cube = this.copy();

        for (let i = 0; i < cube.vertices.length; i++) {
            const v = cube.vertices[i];
            cube.vertices[i] = v.rotateAroundCenter(angle, axis, cube.center);
        }

        return cube;
    }

    scale(factor: number) {
        const cube = this.copy();

        for (let i = 0; i < cube.vertices.length; i++) {
            const v = cube.vertices[i];
            const translated = v.sub(cube.center);
            const scaled = translated.scale(factor);
            cube.vertices[i] = scaled.add(cube.center);
        }
        cube.size *= factor;

        return cube;
    }

    projectedVertices() {
        return this.vertices.map((v) => v.project());
    }

    getNeighbors(i: number) {
        return [i ^ 1, i ^ 2, i ^ 4];
    }

    getFaces() {
        return [
            [0, 1, 3, 2], // BACK  (−Z)
            [4, 6, 7, 5], // FRONT (+Z)

            [0, 4, 5, 1], // BOTTOM (−Y)
            [2, 3, 7, 6], // TOP    (+Y)

            [0, 2, 6, 4], // LEFT  (−X)
            [1, 5, 7, 3], // RIGHT (+X)
        ];
    }

    getFaceNormal(face: number[]) {
        const A = this.vertices[face[0]];
        const B = this.vertices[face[1]];
        const C = this.vertices[face[2]];

        const AB = B.sub(A);
        const AC = C.sub(A);

        return new Vec3D(
            AB.y * AC.z - AB.z * AC.y,
            AB.z * AC.x - AB.x * AC.z,
            AB.x * AC.y - AB.y * AC.x
        );
    }
}