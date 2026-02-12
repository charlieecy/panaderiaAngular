import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // Variables para el formulario
  selectedProduct: string = 'Pistola';
  price: number = 0.45;
  quantity: number = 1;

  // Array de productos en el carrito
  productos: any[] = [];

  ngOnInit() {
    // Cargar productos desde localStorage al iniciar
    const saved = localStorage.getItem('panaderia-productos');
    if (saved) {
      try {
        const loadedProducts = JSON.parse(saved);
        // Validar que todos los productos tengan la propiedad price
        this.productos = loadedProducts.filter((p: any) => p.price !== undefined && p.price !== null);

        // Si se filtraron productos, guardar la versión limpia
        if (this.productos.length !== loadedProducts.length) {
          console.warn('Se encontraron productos con precios inválidos y fueron eliminados');
          this.saveToLocalStorage();
        }
      } catch (e) {
        console.error('Error al cargar productos desde localStorage:', e);
        this.productos = [];
        localStorage.removeItem('panaderia-productos');
      }
    }
  }

  // Cambiar precio cuando se selecciona un producto
  changePrice() {
    if (this.selectedProduct === 'Chapata') {
      this.price = 0.65;
    } else if (this.selectedProduct === 'Baguette') {
      this.price = 0.55;
    } else if (this.selectedProduct === 'Pistola') {
      this.price = 0.45;
    }
  }

  // Añadir producto al carrito
  addProduct() {
    if (!this.quantity || this.quantity <= 0) {
      alert('Introduce una cantidad válida');
      return;
    }

    // Buscar si el producto ya existe
    const existingProduct = this.productos.find(p => p.name === this.selectedProduct);

    if (existingProduct) {
      // Si existe, actualizar precio (por si cambió), cantidad y total
      existingProduct.price = this.price;
      existingProduct.quantity += this.quantity;
      existingProduct.total = existingProduct.price * existingProduct.quantity;
    } else {
      // Si no existe, añadir nuevo producto
      const newProduct = {
        name: this.selectedProduct,
        price: this.price,
        quantity: this.quantity,
        total: this.price * this.quantity,
        selected: false
      };
      this.productos.push(newProduct);
    }

    // Guardar en localStorage
    this.saveToLocalStorage();

    // Restaurar valores por defecto
    this.selectedProduct = 'Pistola';
    this.price = 0.45;
    this.quantity = 1;
  }

  // Eliminar productos seleccionados
  deleteLine() {
    this.productos = this.productos.filter(p => !p.selected);
    this.saveToLocalStorage();
  }

  // Calcular total
  calculateTotal(): number {
    return this.productos.reduce((sum, p) => sum + p.total, 0);
  }

  // Guardar en localStorage
  saveToLocalStorage() {
    localStorage.setItem('panaderia-productos', JSON.stringify(this.productos));
  }

  // Imprimir ticket
  printTicket() {
    let message = 'TICKET DE COMPRA\n\n';

    this.productos.forEach(p => {
      message += `${p.name} - ${p.price.toFixed(2)} € x ${p.quantity} = ${p.total.toFixed(2)} €\n`;
    });

    message += `\nTOTAL: ${this.calculateTotal().toFixed(2)} €`;
    alert(message);
  }
}
