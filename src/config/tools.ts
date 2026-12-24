import {
  Activity,
  Atom,
  Binary,
  Cable,
  Cat,
  ChefHat,
  Container,
  Crosshair,
  Database,
  Dog,
  Fingerprint,
  FolderSearch,
  Globe,
  Hash,
  KeyRound,
  ListTree,
  LockOpen,
  Network,
  Package,
  Radar,
  Radio,
  Route,
  Satellite,
  ScanSearch,
  SquareTerminal,
  Swords,
  Waypoints,
  Wifi,
  Worm,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory =
  | "activeDirectory"
  | "commandControl"
  | "dataAnalysis"
  | "environment"
  | "exploitation"
  | "fuzzing"
  | "interception"
  | "networkScan"
  | "osint"
  | "passwords"
  | "pivoting"
  | "remoteAccess"
  | "reverseEngineering"
  | "trafficAnalysis"
  | "vulnerabilityScan"
  | "webTesting"
  | "wireless"
  | "wordlists";

export interface Tool {
  name: string;
  icon: LucideIcon;
  category: ToolCategory;
}

export const toolRows: Tool[][] = [
  [
    { name: "Nmap", icon: Radar, category: "networkScan" },
    { name: "Wireshark", icon: Activity, category: "trafficAnalysis" },
    { name: "Burp Suite", icon: Globe, category: "webTesting" },
    { name: "Gobuster", icon: FolderSearch, category: "fuzzing" },
    { name: "Nuclei", icon: Atom, category: "vulnerabilityScan" },
    { name: "sqlmap", icon: Database, category: "webTesting" },
    { name: "Shodan", icon: Satellite, category: "osint" },
    { name: "ffuf", icon: Zap, category: "fuzzing" },
    { name: "Nikto", icon: ScanSearch, category: "vulnerabilityScan" },
    { name: "Amass", icon: Waypoints, category: "osint" },
  ],
  [
    { name: "Exegol", icon: Container, category: "environment" },
    { name: "Metasploit", icon: Crosshair, category: "exploitation" },
    { name: "Hydra", icon: KeyRound, category: "passwords" },
    { name: "Bettercap", icon: Network, category: "interception" },
    { name: "John the Ripper", icon: LockOpen, category: "passwords" },
    { name: "Ghidra", icon: Binary, category: "reverseEngineering" },
    { name: "Hashcat", icon: Hash, category: "passwords" },
    { name: "Aircrack-ng", icon: Wifi, category: "wireless" },
    { name: "SecLists", icon: ListTree, category: "wordlists" },
    { name: "CyberChef", icon: ChefHat, category: "dataAnalysis" },
  ],
  [
    { name: "BloodHound", icon: Dog, category: "activeDirectory" },
    { name: "Impacket", icon: Package, category: "activeDirectory" },
    { name: "Responder", icon: Radio, category: "interception" },
    { name: "Ligolo-ng", icon: Route, category: "pivoting" },
    { name: "NetExec", icon: Swords, category: "activeDirectory" },
    { name: "Sliver", icon: Worm, category: "commandControl" },
    { name: "Mimikatz", icon: Cat, category: "activeDirectory" },
    { name: "Evil-WinRM", icon: SquareTerminal, category: "remoteAccess" },
    { name: "Kerbrute", icon: Fingerprint, category: "activeDirectory" },
    { name: "Chisel", icon: Cable, category: "pivoting" },
  ],
];
