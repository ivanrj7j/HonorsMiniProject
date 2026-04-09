# Honors Mini Project: 3D Cube Rendering with p5.js

![Cube](/screenshot/cube.png)

## Description

This is a college mini project demonstrating 3D graphics rendering using p5.js and TypeScript. The project renders a 3D cube that rotates continuously in 3D space, with back face culling, projection to 2D, and wireframe visualization. The cube is translated vertically in a sinusoidal motion, creating a dynamic scene.

## Scene Description

The scene features a single 3D cube positioned at the center of a 600x600 pixel canvas. The cube undergoes continuous rotation around all three axes (X, Y, Z) simultaneously, creating a tumbling effect. Additionally, the cube translates vertically (along the Y-axis) in a sinusoidal pattern, oscillating up and down. The background is a neutral gray (127), and the cube's faces are colored distinctly: red (back), green (front), blue (bottom), cyan (top), magenta (left), and yellow (right). The cube is rendered with both filled faces (using back face detection) and wireframe edges, with small circles marking the vertices.

## Techniques Used

This project implements several fundamental 3D graphics techniques:

- **3D to 2D Projection**: Converts 3D vertices to 2D screen coordinates using simple orthographic projection (discarding Z-coordinate).
- **Rotation**: Rotates the cube around X, Y, and Z axes using rotation matrices.
- **Translation**: Moves the cube in 3D space, specifically along the Y-axis with sinusoidal motion.
- **Scaling**: The Vec3D class supports scaling, though not actively used in the main animation.
- **Back Face Detection/Culling**: Only renders faces whose normal vector points towards the camera (dot product with camera vector > 0), improving performance and realism.
- **Wireframe Rendering**: Draws edges between vertices to show the cube's structure.
- **Vertex and Edge Visualization**: Displays vertices as small circles and connects them with lines.
- **Vector Mathematics**: Custom Vec3D class handles 3D vector operations (addition, subtraction, multiplication, division, dot product, rotation).
- **Face Normal Calculation**: Computes surface normals for each face using cross product of edge vectors.

## Installation and Running

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd HonorsMiniProject
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the development server**:
   ```
   npx vite
   ```

4. **Open in browser**:
   - The development server will start and provide a local URL (usually `http://localhost:5173`).
   - Open this URL in your web browser to view the 3D cube animation.

### Build for Production

To build the project for production:

```
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

- `src/main.ts`: Main entry point with p5.js sketch and animation logic
- `src/cube.ts`: Cube class with 3D operations
- `src/vector/Vec3D.ts`: 3D vector utility class
- `index.html`: HTML entry point
- `vite.config.ts`: Vite configuration
- `tsconfig.json`: TypeScript configuration
- `package.json`: Project dependencies and scripts

## Dependencies

- `p5`: Creative coding library for graphics and animation
- `vite`: Fast build tool and development server
- `typescript`: TypeScript compiler

## Browser Compatibility

This project uses modern web APIs and should work in all modern browsers that support ES6 modules and Canvas 2D API.