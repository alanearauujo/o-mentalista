//go:build js && wasm

// Ponte entre o motor e o navegador. Depois de carregado, o jogo chama:
//
//	window.mentalistaMotor.gerarCaso(semente, dificuldade) -> string JSON
//	window.mentalistaMotor.versao() -> string
package main

import "syscall/js"

const versao = "1.0.0"

func main() {
	gerar := js.FuncOf(func(this js.Value, args []js.Value) any {
		semente, dificuldade := uint64(0), 1
		if len(args) > 0 {
			semente = uint64(args[0].Float())
		}
		if len(args) > 1 {
			dificuldade = args[1].Int()
		}
		return Gerar(semente, dificuldade).JSON()
	})
	ver := js.FuncOf(func(this js.Value, args []js.Value) any { return versao })
	motor := js.Global().Get("Object").New()
	motor.Set("gerarCaso", gerar)
	motor.Set("versao", ver)
	js.Global().Set("mentalistaMotor", motor)
	js.Global().Call("dispatchEvent", js.Global().Get("Event").New("motor-pronto"))
	select {} // mantém o motor vivo enquanto a página estiver aberta
}
