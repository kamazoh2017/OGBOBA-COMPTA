import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des approvisionnements
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des approvisionnements
  return NextResponse.json({ message: 'Liste des approvisionnements' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer un approvisionnement
  return NextResponse.json({ message: 'Approvisionnement créé' });
}
