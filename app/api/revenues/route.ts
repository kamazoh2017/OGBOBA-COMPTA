import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des recettes
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des recettes
  return NextResponse.json({ message: 'Liste des recettes' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer une recette
  return NextResponse.json({ message: 'Recette créée' });
}
