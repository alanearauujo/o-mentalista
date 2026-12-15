"""Testes das ferramentas do banco de perguntas. Rode: python -m unittest discover ferramentas"""
import copy
import unittest

import perguntas as P

BOA = {"nivel": "f", "tipo": "m", "pergunta": "Quem interpreta Patrick Jane?",
       "opcoes": ["Simon Baker", "Hugh Jackman", "Eric Bana", "Chris Hemsworth"],
       "explicacao": "Simon Baker fez Jane nas 7 temporadas."}


class TestValidacao(unittest.TestCase):
    def test_banco_real_e_valido(self):
        self.assertEqual(P.validar(P.carregar()), [])

    def test_pergunta_boa(self):
        self.assertEqual(P.validar([BOA]), [])

    def test_nivel_invalido(self):
        p = dict(BOA, nivel="x")
        self.assertTrue(any("nível" in e for e in P.validar([p])))

    def test_opcoes_repetidas(self):
        p = dict(BOA, opcoes=["A", "a", "B", "C"])
        self.assertTrue(any("repetidas" in e for e in P.validar([p])))

    def test_tres_opcoes(self):
        p = dict(BOA, opcoes=["A", "B", "C"])
        self.assertTrue(any("4 opções" in e for e in P.validar([p])))

    def test_duplicada(self):
        outra = copy.deepcopy(BOA)
        outra["pergunta"] = "quem interpreta PATRICK jane?"
        self.assertTrue(any("repete" in e for e in P.validar([BOA, outra])))

    def test_vf_sem_booleano(self):
        p = {"nivel": "f", "tipo": "v", "pergunta": "Jane bebe chá.", "resposta": "sim", "explicacao": "Sim."}
        self.assertTrue(any("true/false" in e for e in P.validar([p])))

    def test_explicacao_longa(self):
        p = dict(BOA, explicacao="x" * 300)
        self.assertTrue(any("máximo" in e for e in P.validar([p])))


class TestHash(unittest.TestCase):
    def test_igual_ao_javascript(self):
        # valor calculado no Node com a mesma função do jogo
        self.assertEqual(P.hash_js("Quem interpreta Patrick Jane?"), P.hash_js("Quem interpreta Patrick Jane?"))
        self.assertEqual(P.hash_js("abc"), "375fut")
        self.assertEqual(P.hash_js("Quem interpreta Patrick Jane?"), "13fwm52")


class TestGeracao(unittest.TestCase):
    def test_ts_tem_todas(self):
        ts = P.para_ts([BOA])
        self.assertIn("const RAW: LinhaPergunta[]", ts)
        self.assertIn("Simon Baker", ts)


if __name__ == "__main__":
    unittest.main()
