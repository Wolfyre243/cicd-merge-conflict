import shp from "shpjs";
import fs from "fs/promises";

const SDfilepath = "SD_BLDG_2024.zip";
// const WCfilepath = "LOD2_2019.zip";
const WCfilepath = "LOD2_2019.zip";

const sdFile = await fs.readFile(SDfilepath);
const sdData = await shp(sdFile);

const wcFile = await fs.readFile(WCfilepath);
const wcData = await shp(wcFile);

const buildingName = 'ABDULLAH SHOOKER JEWISH WELFARE HOME'

const sdDataArr = [];
for (const feature of sdData.features) {
  // if (feature.properties.BUILDING_N === buildingName)
    sdDataArr.push(feature.properties.BUILDING_N);
}

const wcDataArr = [];
for (const feature of wcData.features) {
  // if (feature.properties.BUILDING_N === buildingName)
    wcDataArr.push(feature.properties.BUILDING_N);
}

console.log("SD Data:");
console.dir(sdDataArr.sort((a, b) => a.localeCompare(b)), {depth: null});
console.log("WC Data:");
console.dir(wcDataArr.sort((a, b) => a.localeCompare(b)), {depth: null});