import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Categoria } from '../../models/categoria';
import { CategoriaService } from '../../services/categoria.service';
import { NotificacionService } from '../../services/notificacion.service';

@Component({
  selector: 'app-categoria-page',
  imports: [ReactiveFormsModule],
  templateUrl: './categoria-page.html'
})
export class CategoriaPage implements OnInit {
  private readonly categoriaService = inject(CategoriaService);
  private readonly notificacion = inject(NotificacionService);
  private readonly fb = inject(FormBuilder);

  readonly categorias = signal<Categoria[]>([]);
  readonly editandoId = signal<number | null>(null);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]]
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.categoriaService.listar().subscribe(data => this.categorias.set(data));
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const categoria: Categoria = { nombre: this.form.getRawValue().nombre.trim() };
    const id = this.editandoId();
    const peticion = id === null
      ? this.categoriaService.guardar(categoria)
      : this.categoriaService.actualizar(id, categoria);

    peticion.subscribe(() => {
      this.notificacion.exito(id === null ? 'Categoría registrada' : 'Categoría actualizada');
      this.cancelar();
      this.cargar();
    });
  }

  editar(categoria: Categoria): void {
    this.editandoId.set(categoria.id ?? null);
    this.form.setValue({ nombre: categoria.nombre });
  }

  eliminar(categoria: Categoria): void {
    if (categoria.id == null || !confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) {
      return;
    }
    this.categoriaService.eliminar(categoria.id).subscribe(() => {
      this.notificacion.exito('Categoría eliminada');
      if (this.editandoId() === categoria.id) {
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
