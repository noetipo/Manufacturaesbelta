package com.ejemplo.msproductoservice.service.impl;

import com.ejemplo.msproductoservice.entity.Producto;
import com.ejemplo.msproductoservice.feign.CategoriaFeign;
import com.ejemplo.msproductoservice.repository.ProductoRepository;
import com.ejemplo.msproductoservice.service.ProductoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaFeign categoriaFeign;

    @Override
    public List<Producto> listar() {
        List<Producto> productos = productoRepository.findAll();
        productos.forEach(p ->
                p.setCategoria(categoriaFeign.buscarPorId(p.getCategoriaId())));
        return productos;
    }

    @Override
    public Optional<Producto> buscarPorId(Integer id) {
        return productoRepository.findById(id).map(p -> {
            p.setCategoria(categoriaFeign.buscarPorId(p.getCategoriaId()));
            return p;
        });
    }

    @Override
    public Producto guardar(Producto producto) {
        return productoRepository.save(producto);
    }

    @Override
    public Producto actualizar(Integer id, Producto producto) {
        producto.setId(id);
        return productoRepository.save(producto);
    }

    @Override
    public void eliminar(Integer id) {
        productoRepository.deleteById(id);
    }
}

