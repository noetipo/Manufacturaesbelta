package com.ejemplo.msproductoservice.feign;

import com.ejemplo.msproductoservice.dto.Categoria;
import org.springframework.stereotype.Component;

@Component
public class CategoriaFeignFallback implements CategoriaFeign {

    @Override
    public Categoria buscarPorId(Integer id) {
        Categoria categoria = new Categoria();
        categoria.setId(id);
        categoria.setNombre("Servicio no disponible");
        return categoria;
    }
}

