'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Link as LinkIcon, Palette, Clock, Upload, Users, Copy, Tablet } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const storeLink = "padoca.express/pao-de-forno";

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Configurações da Loja</h2>
          <p className="text-muted-foreground">
            Personalize a aparência e as regras de funcionamento da sua padaria online.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <Palette className="w-8 h-8 text-accent" />
            <div>
              <CardTitle>Identidade Visual</CardTitle>
              <CardDescription>Deixe a loja com a cara da sua marca.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="logo">Logo da Padaria</Label>
              <div className="flex items-center gap-4">
                <Input id="logo" type="file" className="w-full" />
                <Button variant="outline" size="icon"><Upload className="w-4 h-4" /></Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="primary-color">Cor Primária (Botões)</Label>
              <Input id="primary-color" placeholder="#7B3F00" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="accent-color">Cor de Destaque</Label>
              <Input id="accent-color" placeholder="#D4A373" />
            </div>
            <Button className="w-full">Salvar Aparência</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <Clock className="w-8 h-8 text-accent" />
            <div>
              <CardTitle>Horários e Capacidade</CardTitle>
              <CardDescription>Defina quando e quantos pedidos aceitar.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="open-time">Abertura</Label>
                <Input id="open-time" type="time" defaultValue="06:00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="close-time">Fechamento</Label>
                <Input id="close-time" type="time" defaultValue="20:00" />
              </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="capacity">Pedidos por intervalo de 15 min</Label>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-muted-foreground" />
                <Input id="capacity" type="number" placeholder="10" defaultValue="10" />
              </div>
            </div>
            <Button className="w-full">Salvar Horários</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <LinkIcon className="w-8 h-8 text-accent" />
            <div>
              <CardTitle>Link da sua Loja</CardTitle>
              <CardDescription>Compartilhe com seus clientes.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">Este é o endereço exclusivo da sua padaria online:</p>
            <div className="flex items-center gap-2">
              <Input type="text" readOnly value={storeLink} className="bg-muted" />
              <Button variant="outline" size="icon" onClick={() => navigator.clipboard.writeText(storeLink)}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link href={`//${storeLink}`} target="_blank" rel="noopener noreferrer">
                Visitar minha loja
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <Tablet className="w-8 h-8 text-accent" />
            <div>
              <CardTitle>Modo Totem</CardTitle>
              <CardDescription>Página para cadastro de clientes no seu estabelecimento.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-sm text-muted-foreground">Use esta página em um tablet na sua loja para que novos clientes possam se cadastrar facilmente.</p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/totem" target="_blank" rel="noopener noreferrer">
                Acessar Modo Totem
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
