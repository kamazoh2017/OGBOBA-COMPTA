import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des activités
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des activités
  return NextResponse.json({ message: 'Liste des activités' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer une activité
  return NextResponse.json({ message: 'Activité créée' });
}
