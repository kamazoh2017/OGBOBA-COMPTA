import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des rôles
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des rôles
  return NextResponse.json({ message: 'Liste des rôles' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer un rôle
  return NextResponse.json({ message: 'Rôle créé' });
}
