import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { cva } from 'class-variance-authority';
import {
  LucideArrowUpRight,
  LucideBell,
  LucideBookCheck,
  LucideBookOpen,
  LucideBookUser,
  LucideCalendarClock,
  LucideChevronDown,
  LucideCircleCheck,
  LucideClipboardCheck,
  LucideDatabase,
  LucideDownload,
  LucideDynamicIcon,
  LucideFileChartColumnIncreasing,
  LucideFilter,
  LucideGraduationCap,
  LucideLayoutDashboard,
  LucideLibraryBig,
  LucidePanelLeft,
  LucidePlus,
  LucideRefreshCw,
  LucideSearch,
  LucideShieldUser,
  LucideSlidersHorizontal,
  LucideSparkles,
  LucideTags,
  LucideUndo2,
  type LucideIcon,
} from '@lucide/angular';

import { cn } from '../lib/utils';

type SectionKey =
  | 'panel'
  | 'libros'
  | 'autores'
  | 'categorias'
  | 'estudiantes'
  | 'prestamos'
  | 'devoluciones'
  | 'reportes'
  | 'usuarios';

type ReportScope = 'semana' | 'mes' | 'semestre';

interface NavigationItem {
  key: SectionKey;
  label: string;
  meta: string;
  icon: LucideIcon;
}

interface Metric {
  label: string;
  value: string;
  detail: string;
  trend: string;
  trendClass: string;
  icon: LucideIcon;
  iconClass: string;
}

interface ModuleCard {
  key: SectionKey;
  label: string;
  description: string;
  count: string;
  action: string;
  icon: LucideIcon;
  iconClass: string;
}

@Component({
  selector: 'app-root',
  imports: [NgClass, LucideDynamicIcon],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly activeSection = signal<SectionKey>('panel');
  readonly reportScope = signal<ReportScope>('semana');

  readonly icons = {
    brand: LucideLibraryBig,
    search: LucideSearch,
    bell: LucideBell,
    plus: LucidePlus,
    database: LucideDatabase,
    sliders: LucideSlidersHorizontal,
    download: LucideDownload,
    filter: LucideFilter,
    chevronDown: LucideChevronDown,
    calendar: LucideCalendarClock,
    report: LucideFileChartColumnIncreasing,
    panel: LucidePanelLeft,
    sparkles: LucideSparkles,
    arrow: LucideArrowUpRight,
  };

  readonly navigation: NavigationItem[] = [
    {
      key: 'panel',
      label: 'Panel',
      meta: 'Resumen general',
      icon: LucideLayoutDashboard,
    },
    {
      key: 'libros',
      label: 'Libros',
      meta: 'Inventario y disponibilidad',
      icon: LucideBookOpen,
    },
    {
      key: 'autores',
      label: 'Autores',
      meta: 'Catálogo bibliográfico',
      icon: LucideBookUser,
    },
    {
      key: 'categorias',
      label: 'Categorías',
      meta: 'Clasificación',
      icon: LucideTags,
    },
    {
      key: 'estudiantes',
      label: 'Estudiantes',
      meta: 'Registro universitario',
      icon: LucideGraduationCap,
    },
    {
      key: 'prestamos',
      label: 'Préstamos',
      meta: 'Altas y seguimiento',
      icon: LucideRefreshCw,
    },
    {
      key: 'devoluciones',
      label: 'Devoluciones',
      meta: 'Recepción y multas',
      icon: LucideUndo2,
    },
    {
      key: 'reportes',
      label: 'Reportes',
      meta: 'Indicadores rápidos',
      icon: LucideFileChartColumnIncreasing,
    },
    {
      key: 'usuarios',
      label: 'Usuarios',
      meta: 'Roles del sistema',
      icon: LucideShieldUser,
    },
  ];

  readonly metrics: Metric[] = [
    {
      label: 'Libros disponibles',
      value: '842',
      detail: '67% del inventario activo',
      trend: '+48 esta semana',
      trendClass: 'text-emerald-700 bg-emerald-50 ring-emerald-600/15',
      icon: LucideBookCheck,
      iconClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    },
    {
      label: 'Préstamos activos',
      value: '126',
      detail: '18 vencen en 48 horas',
      trend: '+12 hoy',
      trendClass: 'text-sky-700 bg-sky-50 ring-sky-600/15',
      icon: LucideClipboardCheck,
      iconClass: 'bg-sky-50 text-sky-700 ring-sky-600/15',
    },
    {
      label: 'Devoluciones hoy',
      value: '34',
      detail: '4 con observaciones',
      trend: '92% a tiempo',
      trendClass: 'text-amber-700 bg-amber-50 ring-amber-600/15',
      icon: LucideCircleCheck,
      iconClass: 'bg-amber-50 text-amber-700 ring-amber-600/15',
    },
    {
      label: 'Estudiantes',
      value: '1,486',
      detail: '211 usuarios frecuentes',
      trend: '+31 nuevos',
      trendClass: 'text-rose-700 bg-rose-50 ring-rose-600/15',
      icon: LucideGraduationCap,
      iconClass: 'bg-rose-50 text-rose-700 ring-rose-600/15',
    },
  ];

  readonly modules: ModuleCard[] = [
    {
      key: 'libros',
      label: 'CRUD de libros',
      description: 'Alta, edición, búsqueda y control de ejemplares.',
      count: '1,248',
      action: 'Registrar libro',
      icon: LucideBookOpen,
      iconClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    },
    {
      key: 'autores',
      label: 'Autores',
      description: 'Relación de obras, nacionalidad y datos principales.',
      count: '318',
      action: 'Nuevo autor',
      icon: LucideBookUser,
      iconClass: 'bg-cyan-50 text-cyan-700 ring-cyan-600/15',
    },
    {
      key: 'categorias',
      label: 'Categorías',
      description: 'Agrupa libros por áreas académicas y colecciones.',
      count: '42',
      action: 'Nueva categoría',
      icon: LucideTags,
      iconClass: 'bg-violet-50 text-violet-700 ring-violet-600/15',
    },
    {
      key: 'estudiantes',
      label: 'Estudiantes',
      description: 'Expedientes, matrículas y estado de préstamo.',
      count: '1,486',
      action: 'Registrar estudiante',
      icon: LucideGraduationCap,
      iconClass: 'bg-rose-50 text-rose-700 ring-rose-600/15',
    },
    {
      key: 'prestamos',
      label: 'Préstamos',
      description: 'Asignación de libros, fechas límite e historial.',
      count: '126',
      action: 'Nuevo préstamo',
      icon: LucideRefreshCw,
      iconClass: 'bg-sky-50 text-sky-700 ring-sky-600/15',
    },
    {
      key: 'devoluciones',
      label: 'Devoluciones',
      description: 'Recepción, validación de estado y cierre del préstamo.',
      count: '34',
      action: 'Registrar devolución',
      icon: LucideUndo2,
      iconClass: 'bg-amber-50 text-amber-700 ring-amber-600/15',
    },
  ];

  readonly currentModule = computed(
    () => this.modules.find((module) => module.key === this.activeSection()) ?? this.modules[0],
  );

  readonly quickFields = [
    {
      label: 'Estudiante',
      options: ['María Fernanda López', 'Carlos Ibarra Moreno', 'Ana Sofía Ríos'],
    },
    {
      label: 'Libro',
      options: ['Arquitectura limpia', 'Bases de datos modernas', 'Algoritmos en acción'],
    },
    {
      label: 'Entrega',
      options: ['7 días', '14 días', '21 días'],
    },
  ];

  readonly availability = [
    { area: 'Ingeniería de software', available: 218, total: 310, bar: 70 },
    { area: 'Base de datos', available: 146, total: 198, bar: 74 },
    { area: 'Redes y seguridad', available: 92, total: 155, bar: 59 },
    { area: 'Administración', available: 184, total: 243, bar: 76 },
  ];

  readonly activeLoans = [
    {
      book: 'Arquitectura limpia',
      student: 'María Fernanda López',
      code: 'PRE-1048',
      due: '12 Jun',
      status: 'A tiempo',
      statusClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    },
    {
      book: 'PostgreSQL avanzado',
      student: 'Carlos Ibarra Moreno',
      code: 'PRE-1047',
      due: '10 Jun',
      status: 'Por vencer',
      statusClass: 'bg-amber-50 text-amber-700 ring-amber-600/15',
    },
    {
      book: 'Sistemas distribuidos',
      student: 'Ana Sofía Ríos',
      code: 'PRE-1046',
      due: '08 Jun',
      status: 'Retrasado',
      statusClass: 'bg-red-50 text-red-700 ring-red-600/15',
    },
    {
      book: 'Modelado de datos',
      student: 'Luis Fernando Vega',
      code: 'PRE-1045',
      due: '14 Jun',
      status: 'A tiempo',
      statusClass: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    },
  ];

  readonly reportBars = [
    { label: 'Préstamos', value: 82, className: 'bg-emerald-500' },
    { label: 'Devoluciones', value: 64, className: 'bg-sky-500' },
    { label: 'Disponibilidad', value: 76, className: 'bg-amber-500' },
  ];

  private readonly navButton = cva(
    'group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-primary/40',
    {
      variants: {
        active: {
          true: 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm',
          false: 'text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground',
        },
      },
    },
  );

  private readonly moduleButton = cva(
    'group flex min-h-32 w-full items-start gap-4 rounded-lg border bg-card p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
    {
      variants: {
        active: {
          true: 'border-ring/60 ring-2 ring-ring/15',
          false: 'border-border',
        },
      },
    },
  );

  private readonly segmentButton = cva(
    'rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
    {
      variants: {
        active: {
          true: 'bg-card text-foreground shadow-sm',
          false: 'text-muted-foreground hover:text-foreground',
        },
      },
    },
  );

  setSection(section: SectionKey) {
    this.activeSection.set(section);
  }

  setReportScope(scope: ReportScope) {
    this.reportScope.set(scope);
  }

  navClass(section: SectionKey) {
    return this.navButton({ active: this.activeSection() === section });
  }

  moduleCardClass(section: SectionKey) {
    return this.moduleButton({ active: this.activeSection() === section });
  }

  segmentClass(scope: ReportScope) {
    return cn(this.segmentButton({ active: this.reportScope() === scope }));
  }
}
