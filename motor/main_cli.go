//go:build !(js && wasm)

// Versão de linha de comando, útil para ver um caso gerado:
//
//	go run ./motor -semente 42 -dificuldade 3
package main

import (
	"flag"
	"fmt"
)

func main() {
	semente := flag.Uint64("semente", 1, "semente do caso")
	dif := flag.Int("dificuldade", 2, "1 fácil, 2 médio, 3 difícil")
	flag.Parse()
	c := Gerar(*semente, *dif)
	nome, unico := Resolver(c)
	fmt.Println(c.JSON())
	fmt.Printf("\nculpado deduzido: %s (solução única: %v)\n", nome, unico)
}
