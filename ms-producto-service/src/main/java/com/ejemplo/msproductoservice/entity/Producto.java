package com.ejemplo.msproductoservice.entity;

import com.ejemplo.msproductoservice.dto.Categoria;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String nombre;
    private Double precio;
    private Integer categoriaId;

    @Transient
    private Categoria categoria;
}

