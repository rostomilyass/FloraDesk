import { clicke } from "./ui.js";
import { Fetchplant } from "./api.js";
import { initPlants } from "./plants.js";
import { initMeteo } from "./meteo.js";

const plants = await Fetchplant();
clicke();
if (plants) initPlants(plants);
initMeteo();
