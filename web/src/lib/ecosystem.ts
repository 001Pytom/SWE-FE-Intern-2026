import { Ecosystem } from "@buf/safedep_api.bufbuild_es/safedep/messages/package/v1/ecosystem_pb.js";

export function toEcosystemEnum(ecosystem: string): Ecosystem {
  switch (ecosystem.toLowerCase()) {
    case "npm":
      return Ecosystem.NPM;
    case "pypi":
      return Ecosystem.PYPI;
    case "go":
    case "golang":
      return Ecosystem.GO;
    case "maven":
      return Ecosystem.MAVEN;
    case "nuget":
      return Ecosystem.NUGET;
    case "cargo":
    case "rust":
      return Ecosystem.CARGO;
    case "gem":
    case "rubygems":
      return Ecosystem.RUBYGEMS;
    default:
      return Ecosystem.UNSPECIFIED;
  }
}