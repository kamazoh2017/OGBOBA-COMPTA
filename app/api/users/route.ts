import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des utilisateurs
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des utilisateurs
  return NextResponse.json({ message: 'Liste des utilisateurs' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer un utilisateur
  return NextResponse.json({ message: 'Utilisateur créé' });
}
