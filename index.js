import shp from "shpjs";
import fs from "fs/promises";

const filepath = "Workingcopy_2024.zip";

const file = await fs.readFile(filepath);
const data = await shp(file);

console.dir(data, { depth: null });
