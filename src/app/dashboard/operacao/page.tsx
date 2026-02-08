import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, UserPlus, ExternalLink, KeyRound, Trash2, Tablet } from 'lucide-react';
import Link from 'next/link';

const operators = [
  {
    id: 'op_01',
    name: 'Atendente Balcão 1',
    username: 'balcao',
  },
  {
    id: 'op_02',
    name: 'Maria Cozinheira',
    username: 'cozinha',
  },
];

export default function OperationManagementPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestão da Operação</h2>
          <p className="text-muted-foreground">
            Gerencie os usuários do painel de operação e acesse as visões de produção.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Button asChild variant="outline">
              <Link href="/totem" target="_blank">
                <Tablet className="mr-2 h-4 w-4" />
                Modo Totem
              </Link>
            </Button>
            <Button asChild>
              <Link href="/operacao/painel" target="_blank">
                <ExternalLink className="mr-2 h-4 w-4" />
                Painel ao Vivo
              </Link>
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Operadores</CardTitle>
            <CardDescription>Usuários com acesso ao painel de operação.</CardDescription>
          </div>
           <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Adicionar Operador
            </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Usuário (login)</TableHead>
                  <TableHead>
                    <span className="sr-only">Ações</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {operators.map((operator) => (
                  <TableRow key={operator.id}>
                    <TableCell className="font-medium">{operator.name}</TableCell>
                    <TableCell>{operator.username}</TableCell>
                    <TableCell className="text-right">
                       <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Ações</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <KeyRound className="mr-2 h-4 w-4" />
                            Redefinir Senha
                          </DropdownMenuItem>
                           <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                             <Trash2 className="mr-2 h-4 w-4" />
                            Excluir Operador
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
