import { NextRequest, NextResponse } from 'next/server';

// TODO: Implémenter la gestion des retraits

export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des retraits
  return NextResponse.json({ message: 'Liste des retraits' });
}

export async function POST(req: NextRequest) {
  // TODO: Créer un retrait
  return NextResponse.json({ message: 'Retrait créé' });
}
