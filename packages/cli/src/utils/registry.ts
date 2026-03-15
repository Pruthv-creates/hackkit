import fetch from "node-fetch";
import { COMPONENT_REGISTRY } from "../../../../lib/registry";

export interface RemoteModule {
  id: string;
  name: string;
  description: string;
  category: string;
  path: string; // Path within the repo
  dependencies?: string[];
  modularStructure?: {
    name: string;
    path: string;
  }[];
}

const DEFAULT_REGISTRY_URL = "https://raw.githubusercontent.com/Pruthv-creates/hackathon-starter-kit/main/registry/modules.json";

export async function fetchRegistry(registryUrl?: string): Promise<RemoteModule[]> {
  const url = registryUrl || DEFAULT_REGISTRY_URL;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Registry fetch failed: ${response.statusText}`);
    return (await response.json()) as RemoteModule[];
  } catch (error) {
    console.warn("⚠️  Remote registry unreachable at GitHub. Falling back to local modules.");
    return transformLocalToRemote(COMPONENT_REGISTRY);
  }
}

function transformLocalToRemote(localRegistry: any[]): RemoteModule[] {
  return localRegistry.map(m => ({
    id: m.id,
    name: m.name,
    description: m.description,
    category: m.category,
    path: m.id.includes('chat') ? 'packages/ui/src/features/TeamChat' : 'packages/ui/src/components/' + m.name,
    dependencies: [],
    modularStructure: m.modularStructure.map((file: any) => ({
      name: file.name,
      path: file.path
    }))
  }));
}
