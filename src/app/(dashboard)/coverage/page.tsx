"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, FileCode, GitBranch, Layers, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CoverageMetric {
  total: number;
  covered: number;
  skipped: number;
  pct: number;
}

interface FileCoverage {
  lines: CoverageMetric;
  statements: CoverageMetric;
  functions: CoverageMetric;
  branches: CoverageMetric;
}

interface CoverageData {
  total: FileCoverage;
  [filePath: string]: FileCoverage;
}

function getColorClass(pct: number): string {
  if (pct >= 80) return "text-green-500";
  if (pct >= 50) return "text-yellow-500";
  return "text-red-500";
}

function getBgColorClass(pct: number): string {
  if (pct >= 80) return "bg-green-500";
  if (pct >= 50) return "bg-yellow-500";
  return "bg-red-500";
}

function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="h-2 w-full rounded-full bg-muted">
      <div
        className={cn("h-2 rounded-full transition-all", getBgColorClass(pct))}
        style={{ width: `${Math.min(pct, 100)}%` }}
      />
    </div>
  );
}

function MetricCard({
  title,
  icon: Icon,
  metric,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  metric: CoverageMetric;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", getColorClass(metric.pct))}>
          {metric.pct.toFixed(1)}%
        </div>
        <p className="text-xs text-muted-foreground">
          {metric.covered} / {metric.total} cobertos
        </p>
        <div className="mt-2">
          <ProgressBar pct={metric.pct} />
        </div>
      </CardContent>
    </Card>
  );
}

function FileRow({ path, coverage }: { path: string; coverage: FileCoverage }) {
  const shortPath = path.replace(/^.*\/t3-challenge\/src\//, "");
  
  return (
    <tr className="border-b hover:bg-muted/50">
      <td className="py-2 px-3 font-mono text-xs">{shortPath}</td>
      <td className={cn("py-2 px-3 text-center text-sm", getColorClass(coverage.lines.pct))}>
        {coverage.lines.pct.toFixed(0)}%
      </td>
      <td className={cn("py-2 px-3 text-center text-sm", getColorClass(coverage.statements.pct))}>
        {coverage.statements.pct.toFixed(0)}%
      </td>
      <td className={cn("py-2 px-3 text-center text-sm", getColorClass(coverage.functions.pct))}>
        {coverage.functions.pct.toFixed(0)}%
      </td>
      <td className={cn("py-2 px-3 text-center text-sm", getColorClass(coverage.branches.pct))}>
        {coverage.branches.pct.toFixed(0)}%
      </td>
    </tr>
  );
}

export default function CoveragePage() {
  const [coverage, setCoverage] = useState<CoverageData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCoverage = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/coverage");
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to fetch coverage");
      }
      const data = await res.json();
      setCoverage(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load coverage");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoverage();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Coverage</h1>
          <p className="text-muted-foreground">Carregando dados de cobertura...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Coverage</h1>
          <p className="text-muted-foreground">Relatório de cobertura de testes</p>
        </div>
        <Card>
          <CardContent className="pt-6">
            <p className="text-destructive">{error}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Execute <code className="bg-muted px-1 rounded">npm run test:coverage</code> para gerar o relatório.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!coverage) return null;

  const files = Object.entries(coverage).filter(([key]) => key !== "total");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Coverage</h1>
          <p className="text-muted-foreground">
            Relatório de cobertura de testes
          </p>
        </div>
        <Button onClick={fetchCoverage} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Atualizar
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Lines"
          icon={FileCode}
          metric={coverage.total.lines}
        />
        <MetricCard
          title="Statements"
          icon={Layers}
          metric={coverage.total.statements}
        />
        <MetricCard
          title="Functions"
          icon={Activity}
          metric={coverage.total.functions}
        />
        <MetricCard
          title="Branches"
          icon={GitBranch}
          metric={coverage.total.branches}
        />
      </div>

      {/* File Details */}
      <Card>
        <CardHeader>
          <CardTitle>Cobertura por Arquivo</CardTitle>
          <CardDescription>
            Detalhamento da cobertura para cada arquivo do projeto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="py-2 px-3 text-left font-medium">Arquivo</th>
                  <th className="py-2 px-3 text-center font-medium">Lines</th>
                  <th className="py-2 px-3 text-center font-medium">Stmts</th>
                  <th className="py-2 px-3 text-center font-medium">Funcs</th>
                  <th className="py-2 px-3 text-center font-medium">Branch</th>
                </tr>
              </thead>
              <tbody>
                {files.map(([path, fileCoverage]) => (
                  <FileRow key={path} path={path} coverage={fileCoverage} />
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
