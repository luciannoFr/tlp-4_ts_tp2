## Investigación

1. ¿Qué diferencia existe entre extends y implements en TypeScript?
2. ¿Qué ventajas ofrece el tipado fuerte en funciones y clases?
3. ¿Qué significa que una clase sea abstracta?
4. ¿Por qué conviene usar getters y setters para el encapsulamiento?
5. Ejemplificar cómo tipar:
a. Una función con parámetros obligatorios y opcionales.
b. Una función que devuelve una Promise.

## Desarrollo

1. La diferencia que existe entre extends e implements en TypeScript es que extends se usa para heredar propiedades y métodos de una clase padre, mientras que implements se usa para implementar una interface que define un contrato de métodos que debe cumplir una clase.

2. El tipado fuerte en funciones y clases ofrece ventajas como la detección de errores en tiempo de compilación, la mejor experiencia de autocompletado y la documentación de tipos.

3. Una clase abstracta es una clase que no puede ser instanciada directamente y que debe ser heredada por otras clases. 

4. Los getters y setters son métodos que permiten acceder y modificar los valores de las propiedades de una clase, ya sean publicos o privados. 

5. a. ejemplo de una funcion con parámetros obligatorios y opcionales
```
function funcion(a: number, b?: number): number {
    if (b) {
        return a + b;
    } else {
        return a;
    }
}
```

b. ejemplo de una funcion que devuelve una Promise

```
function funcion2(a: number, b: number): Promise<number> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(a + b);
        }, 1000);
    });
}
```

