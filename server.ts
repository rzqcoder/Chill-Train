import path from "path";

const currentDir = import.meta.dir;
const trainPath = path.join(currentDir, "train.html");

Bun.serve({
    port: 3000,
    routes: {
        "/train": Bun.file(trainPath),
    },
});

console.log("Train game at http://localhost:3000/train");
