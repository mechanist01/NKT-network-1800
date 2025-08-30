
export interface Relationship {
  overworking: string;
  relationship: string;
  underworking: string;
  count: number;
}

export interface GraphNode {
  id: string;
  name:string;
  x: number;
  y: number;
  z: number;
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}
