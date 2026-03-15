import fetch from "node-fetch";
import { COMPONENT_REGISTRY } from "../../../../lib/registry";

export interface RemoteModule {
  id: string;
  name: string;
  version: string;
  description: string;
  category: string;
  path: string;
  dependencies?: string[];
  homepage?: string;
  env?: string[]; // Required environment variables
}

const DEFAULT_REGISTRY_URL = "https://raw.githubusercontent.com/Pruthv-creates/website-template/main/registry/modules.json";

export async function loadRegistry(registryUrl?: string): Promise<RemoteModule[]> {
  const url = registryUrl || DEFAULT_REGISTRY_URL;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Registry fetch failed: ${response.statusText}`);
    return (await response.json()) as RemoteModule[];
  } catch (error) {
    return transformLocalToRemote(COMPONENT_REGISTRY);
  }
}

function transformLocalToRemote(localRegistry: any[]): RemoteModule[] {
  return localRegistry.map(m => ({
    id: m.id,
    name: m.name,
    version: "1.0.0",
    description: m.description,
    category: m.category,
    path: m.id.includes('chat') ? 'packages/ui/src/features/TeamChat' : 'packages/ui/src/components/' + m.name,
    dependencies: [],
  }));
}
