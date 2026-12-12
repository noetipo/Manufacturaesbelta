import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Categoria } from '../../models/categoria';
import { Producto } from '../../models/producto';
import { CategoriaService } from '../../services/categoria.service';
import { NotificacionService } from '../../services/notificacion.service';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-page',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './producto-page.html'
})
export class ProductoPage implements OnInit {
  private readonly productoService = inject(ProductoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly notificacion = inject(NotificacionService);
  private readonly fb = inject(FormBuilder);

  readonly productos = signal<Producto[]>([]);
  readonly categorias = signal<Categoria[]>([]);
  readonly editandoId = signal<number | null>(null);

  private readonly categoriasPorId = computed(
    () => new Map(this.categorias().map(c => [c.id, c.nombre]))
  );

  readonly form = this.fb.group({
    nombre: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(100)]),
    precio: this.fb.control<number | null>(null, [Validators.required, Validators.min(0)]),
    categoriaId: this.fb.control<number | null>(null, Validators.required)
  });

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargar();
  }

  cargar(): void {
    this.productoService.listar().subscribe(data => this.productos.set(data));
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe(data => this.categorias.set(data));
  }

  /** Usa la categoría que devuelve el backend (@Transient); si no viene, la busca localmente. */
  nombreCategoria(p: Producto): string {
    return p.categoria?.nombre ?? this.categoriasPorId().get(p.categoriaId) ?? `#${p.categoriaId}`;
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { nombre, precio, categoriaId } = this.form.getRawValue();
    const producto: Producto = {
      nombre: nombre.trim(),
      precio: Number(precio),
      categoriaId: Number(categoriaId)
    };
    const id = this.editandoId();
    const peticion = id === null
      ? this.productoService.guardar(producto)
      : this.productoService.actualizar(id, producto);

    peticion.subscribe(() => {
      this.notificacion.exito(id === null ? 'Producto registrado' : 'Producto actualizado');
      this.cancelar();
      this.cargar();
    });
  }

  editar(producto: Producto): void {
    this.editandoId.set(producto.id ?? null);
    this.form.setValue({
      nombre: producto.nombre,
      precio: producto.precio,
      categoriaId: producto.categoriaId
    });
  }

  eliminar(producto: Producto): void {
    if (producto.id == null || !confirm(`¿Eliminar el producto "${producto.nombre}"?`)) {
      return;
    }
    this.productoService.eliminar(producto.id).subscribe(() => {
      this.notificacion.exito('Producto eliminado');
      if (this.editandoId() === producto.id) {
        this.cancelar();
      }
      this.cargar();
    });
  }

  cancelar(): void {
    this.editandoId.set(null);
    this.form.reset();
  }
}
