import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des clôtures
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des clôtures
  return NextResponse.json({ message: 'Liste des clôtures' });
}
export async function POST(req: NextRequest) {
  // TODO: Clôturer une journée
  return NextResponse.json({ message: 'Clôture effectuée' });
}
