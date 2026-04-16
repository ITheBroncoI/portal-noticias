import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DrawerModule } from 'primeng/drawer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, DrawerModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portal-noticias');

  protected readonly breakingNews: readonly string[] = [
    'Bolsa de valores cierra con ganancias récord en el sector tecnológico',
    'Nuevo satélite meteorológico lanzado con éxito desde Cabo Cañaveral',
    'La selección nacional anuncia su lista oficial de convocados',
    'Avances prometedores en la cumbre internacional de energías renovables',
    'El guadalajara sigue como lider en la liga mx tras tropiezo en Monterrey'
  ];

  // Keep the array duplicated to preserve the seamless marquee effect.
  protected readonly tickerHeadlines: readonly string[] = [
    ...this.breakingNews,
    ...this.breakingNews
  ];

  protected readonly categories: readonly {
    readonly icon: string;
    readonly iconColorClass: string;
    readonly name: string;
  }[] = [
    { icon: 'pi pi-chart-line', iconColorClass: 'text-red-500', name: 'Tendencias' },
    { icon: 'pi pi-globe', iconColorClass: 'text-blue-500', name: 'Internacional' },
    { icon: 'pi pi-chart-bar', iconColorClass: 'text-green-500', name: 'Economía' },
    { icon: 'pi pi-desktop', iconColorClass: 'text-purple-500', name: 'Tecnología' }
  ];

  protected readonly dailyTopics: readonly string[] = [
    '#EleccionesPresidenciales',
    '#CumbreClimatica2026',
    '#InnovaciónTecnológica'
  ];

  protected readonly additionalNews: readonly {
    readonly category: string;
    readonly title: string;
    readonly excerpt: string;
    readonly timeAgo: string;
  }[] = [
    {
      category: 'Salud',
      title: 'Hospitales públicos incorporan nuevas unidades de diagnóstico temprano',
      excerpt: 'El programa piloto inició en cinco estados y busca reducir los tiempos de atención en casos crónicos.',
      timeAgo: 'Hace 35 minutos'
    },
    {
      category: 'Educación',
      title: 'Universidades anuncian becas para carreras estratégicas de tecnología',
      excerpt: 'La convocatoria prioriza perfiles en inteligencia artificial, ciberseguridad y ciencia de datos.',
      timeAgo: 'Hace 1 hora'
    },
    {
      category: 'Movilidad',
      title: 'Nuevo corredor de transporte reducirá tiempos de traslado en la zona metropolitana',
      excerpt: 'Autoridades estiman una disminución de hasta 25% en recorridos durante horas pico.',
      timeAgo: 'Hace 2 horas'
    },
    {
      category: 'Medio Ambiente',
      title: 'Comunidades costeras fortalecen plan de prevención ante temporada de ciclones',
      excerpt: 'Se instalarán sistemas de alerta temprana y rutas de evacuación en municipios prioritarios.',
      timeAgo: 'Hace 3 horas'
    }
  ];

  protected readonly trendingItems: readonly {
    readonly rank: number;
    readonly title: string;
    readonly reads: string;
    readonly category: string;
    readonly timeAgo: string;
    readonly momentum: 'up' | 'stable';
  }[] = [
    {
      rank: 1,
      title: 'Elecciones presidenciales: Resultados preliminares',
      reads: '45.2k lecturas',
      category: 'Política',
      timeAgo: 'Hace 20 min',
      momentum: 'up'
    },
    {
      rank: 2,
      title: 'Nueva variante de virus preocupa a científicos',
      reads: '38.1k lecturas',
      category: 'Salud',
      timeAgo: 'Hace 45 min',
      momentum: 'up'
    },
    {
      rank: 3,
      title: 'Criptomonedas alcanzan máximos históricos',
      reads: '29.5k lecturas',
      category: 'Economía',
      timeAgo: 'Hace 1 h',
      momentum: 'stable'
    }
  ];

  protected readonly quickUpdates: readonly {
    readonly title: string;
    readonly timeAgo: string;
  }[] = [
    {
      title: 'Tráfico intenso en zona centro por obras de mantenimiento',
      timeAgo: 'Hace 10 min'
    },
    {
      title: 'Precio del dólar abre con ligera baja frente al cierre previo',
      timeAgo: 'Hace 28 min'
    },
    {
      title: 'Frente frío provocará descenso de temperatura este fin de semana',
      timeAgo: 'Hace 52 min'
    }
  ];

  protected readonly drawerVisible = signal(false);
}
