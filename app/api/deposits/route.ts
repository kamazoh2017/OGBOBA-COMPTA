import { NextRequest, NextResponse } from 'next/server';

// TODO: Implémenter la gestion des versements

export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des versements
  return NextResponse.json({ message: 'Liste des versements' });
}

export async function POST(req: NextRequest) {
  // TODO: Créer un versement
  return NextResponse.json({ message: 'Versement créé' });
}
