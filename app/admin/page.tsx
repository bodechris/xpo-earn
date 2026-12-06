import type { Metadata } from "next";
export const metadata: Metadata = { title: "Earn Admin | BiznesXpo", robots: { index: false, follow: false } };
import Dashboard from "./dashboard";
import "./admin.css";
export default function Admin(){return <Dashboard/>;}
