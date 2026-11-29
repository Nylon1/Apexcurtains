import { phaseTwoBatchOne } from "./phase-two-batch-one";
import { phaseTwoBatchTwo } from "./phase-two-batch-two";
import { phaseTwoBatchThree } from "./phase-two-batch-three";
import { phaseTwoBatchFour } from "./phase-two-batch-four";

export const phaseTwoPages = [...phaseTwoBatchOne, ...phaseTwoBatchTwo, ...phaseTwoBatchThree, ...phaseTwoBatchFour];
export function phaseTwoPage(id: string) {
  const page = phaseTwoPages.find(item => item.id === id);
  if (!page) throw new Error(`Unknown architectural guide: ${id}`);
  return page;
}
