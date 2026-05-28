import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <span class="logo">Tiendita</span>
        </div>
        <ul class="navbar-menu">
          <li>
            <a routerLink="/home" routerLinkActive="active">Inicio</a>
          </li>
          <li>
            <a routerLink="/products" routerLinkActive="active">Productos</a>
          </li>
          <li>
            <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background-color: #2c3e50;
      padding: 0;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: #ecf0f1;
      cursor: pointer;
    }

    .navbar-menu {
      display: flex;
      list-style: none;
      gap: 2rem;
      margin: 0;
      padding: 0;
    }

    .navbar-menu a {
      color: #ecf0f1;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
      padding: 0.5rem 1rem;
      border-radius: 4px;
    }

    .navbar-menu a:hover {
      color: #3498db;
      background-color: rgba(52, 152, 219, 0.1);
    }

    .navbar-menu a.active {
      color: #3498db;
      background-color: rgba(52, 152, 219, 0.2);
      border-bottom: 2px solid #3498db;
    }

    @media (max-width: 768px) {
      .navbar-container {
        flex-direction: column;
        padding: 1rem;
      }

      .navbar-menu {
        gap: 1rem;
        margin-top: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      .logo {
        font-size: 1.2rem;
      }
    }
  `]
})
export class NavbarComponent {

}
