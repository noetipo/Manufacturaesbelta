package com.ejemplo.msproductoservice.feign;


import com.ejemplo.msproductoservice.dto.Categoria;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "ms-catalogo-service", path = "/categoria",
        fallback = CategoriaFeignFallback.class)
public interface CategoriaFeign {

    @GetMapping("/{id}")
    Categoria buscarPorId(@PathVariable("id") Integer id);
}
