export const organizationUrl = "https://github.com/Hen-Local";

export const projects = {
  "live-translator": {
    repository: organizationUrl + "/Hen-Local-Translator",
  },
  player: {
    illustration: "scene-player",
    repository: organizationUrl + "/Hen-Local-Player",
    getStarted: organizationUrl + "/Hen-Local-Player/releases/latest",
  },
  "meeting-agent": {
    illustration: "scene-forum",
    repository: organizationUrl + "/Hen-Local-Meeting-Agent",
    getStarted: organizationUrl + "/Hen-Local-Meeting-Agent#quickstart",
  },
} as const;
