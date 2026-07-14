import path from "path";

const currentDir = import.meta.dir;
const htmlPath = path.join(currentDir, "index.html");
const trainPath = path.join(currentDir, "train.html");

Bun.serve({
    port: 3000,
    routes: {
        "/": Bun.file(htmlPath),
        "/train": Bun.file(trainPath),
    },
});

console.log("Server running at http://localhost:3000");
console.log("Train game at http://localhost:3000/train");