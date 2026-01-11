export let latestLandmarks = null;

export function setupPose(pose) {
  pose.onResults((results) => {
    if (!results.poseLandmarks) return;
    latestLandmarks = results.poseLandmarks;
  });
}