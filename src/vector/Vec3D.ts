export default class Vec3D{
    x:number; 
    y:number;
    z:number;

    constructor(x:number, y:number, z:number){
        this.x = x;
        this.y = y;
        this.z = z;
    }

    add(b:Vec3D|number){
        if(typeof b === 'number') return new Vec3D(this.x + b, this.y + b, this.z + b);
        return new Vec3D(this.x + b.x, this.y + b.y, this.z + b.z);
    }

    sub(b:Vec3D|number){
        if(typeof b === 'number') return new Vec3D(this.x - b, this.y - b, this.z - b);
        return new Vec3D(this.x - b.x, this.y - b.y, this.z - b.z);
    }

    mul(b:Vec3D|number){
        if(typeof b === 'number') return new Vec3D(this.x*b, this.y*b, this.z*b);
        return new Vec3D(this.x*b.x, this.y*b.y, this.z*b.z);
    }

    div(b:Vec3D|number){
        if(typeof b === 'number') return new Vec3D(this.x/b, this.y/b, this.z/b);
        return new Vec3D(this.x/b.x, this.y/b.y, this.z/b.z);
    }

    dot(b:Vec3D){
        return this.x*b.x + this.y*b.y + this.z*b.z;
    }

    translate(b:Vec3D){
        return this.add(b);
    }

    scale(b:Vec3D|number){
        return this.mul(b);
    }

    rotate(angle:number, axis:'x'|'y'|'z'){
        const x = this.x;
        const y = this.y;
        const z = this.z;

        const cosT = Math.cos(angle);
        const sinT = Math.sin(angle);

        if(axis === 'x'){
            return new Vec3D(x, y*cosT - z*sinT, y*sinT + z*cosT);
        }else if(axis === 'y'){
            return new Vec3D(x*cosT + z*sinT, y, -x*sinT + z*cosT);
        }else{
            return new Vec3D(x*cosT - y*sinT, x*sinT + y*cosT, z);
        }
    }

    rotateAroundCenter(angle:number, axis:'x'|'y'|'z', center:Vec3D){
        const translated = this.sub(center);
        const rotated = translated.rotate(angle, axis);
        return center.add(rotated);
    }

    isEqual(b:Vec3D){
        return this.x == b.x && this.y == b.y && this.z == b.z;
    }

    project(){
        return {
            x : this.x,
            y : this.y
        };
    }
}