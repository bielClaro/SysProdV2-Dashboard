import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Search,
  ArrowDownToLine,
  Pencil,
  X,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { CustomDropdown } from '../components/CustomDropdown';

export function MovimentacaoView({ ctx }: { ctx: any }) {
  const {
    catalogoDb,
    currentView,
    desc,
    editandoLocalId,
    handleAlterarStatusIntegridade,
    handleAtualizarLocalExato,
    handleRegistrarMovimentacaoPeca,
    handleSelecionarPecaParaMovimentacao,
    info,
    isDropZoneActive,
    isVisitante,
    item,
    lista,
    m,
    movBusca,
    movFeedback,
    movFiltroStatus,
    movItemArrastado,
    movLocalInput,
    movObsInput,
    movQtdInput,
    movReg,
    movStatusInput,
    movimentacoesPecas,
    novoLocalTemp,
    pecasPintadas,
    setEditandoLocalId,
    setIsDropZoneActive,
    setMovBusca,
    setMovFeedback,
    setMovFiltroStatus,
    setMovItemArrastado,
    setMovLocalInput,
    setMovObsInput,
    setMovQtdInput,
    setMovStatusInput,
    setNovoLocalTemp,
    termo,
    userRole,
    y,
  } = ctx;
  return (
          {currentView === 'movimentacao' && ['manuseio', 'gestao_pintura', 'visitante'].includes(userRole) && (() => {
            const totalAptas = movimentacoesPecas
              .filter((m) => m.status === 'apta')
              .reduce((acc, cur) => acc + cur.quantidade, 0);
            const totalConfinadas = movimentacoesPecas
              .filter((m) => m.status === 'confinamento')
              .reduce((acc, cur) => acc + cur.quantidade, 0);

            const mapaMovPorHistId = new Map(movimentacoesPecas.map((m) => [m.historicoId, m]));

            const listaHistoricoMov = pecasPintadas.filter((item) => {
              const movReg = mapaMovPorHistId.get(item.id);
              if (movFiltroStatus === 'apta' && movReg?.status !== 'apta') return false;
              if (movFiltroStatus === 'confinamento' && movReg?.status !== 'confinamento') return false;

              const termo = movBusca.toLowerCase().trim();
              if (!termo) return true;
              const desc = (catalogoDb[item.partNumber]?.descricao || '').toLowerCase();
              const local = (movReg?.localExato || '').toLowerCase();
              return (
                item.partNumber.toLowerCase().includes(termo) ||
                item.codigo.toLowerCase().includes(termo) ||
                local.includes(termo) ||
                desc.includes(termo)
              );
            });

            return (
              <motion.div
                key="movimentacao"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Localização & Status de Integridade</h2>
                    <p className="text-xs text-slate-400">
                      Arraste uma peça do Histórico para a área abaixo para modificar status, quantidade separada e localização
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="px-4 py-2.5 rounded-2xl bg-[#12141C]/85 border border-emerald-500/35 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Aptas para Uso</span>
                      <span className="text-base font-bold text-emerald-400">
                        {totalAptas.toLocaleString('pt-BR')} un.
                      </span>
                    </div>
                    <div className="px-4 py-2.5 rounded-2xl bg-[#12141C]/85 border border-amber-500/40 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Em Confinamento</span>
                      <span className="text-base font-bold text-amber-400">
                        {totalConfinadas.toLocaleString('pt-BR')} un.
                      </span>
                    </div>
                  </div>
                </div>
                {!isVisitante && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!isDropZoneActive) setIsDropZoneActive(true);
                  }}
                  onDragLeave={() => setIsDropZoneActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDropZoneActive(false);
                    const histId = e.dataTransfer.getData('text/plain');
                    const pecaEncontrada = pecasPintadas.find((p) => p.id === histId);
                    if (pecaEncontrada) {
                      handleSelecionarPecaParaMovimentacao(pecaEncontrada);
                    }
                  }}
                  className={`rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border-2 transition-all p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] ${
                    isDropZoneActive
                      ? 'border-[#0072CE] bg-[#0072CE]/15 scale-[1.005] shadow-[0_0_35px_rgba(0,114,206,0.35)]'
                      : movItemArrastado
                      ? 'border-[#0072CE]/55'
                      : 'border-dashed border-white/20'
                  }`}
                >
                  {!movItemArrastado ? (
                    <div className="py-10 px-4 text-center flex flex-col items-center justify-center">
                      <div
                        className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-3 transition-colors ${
                          isDropZoneActive
                            ? 'bg-[#0072CE] border-blue-300 text-white'
                            : 'bg-[#0072CE]/15 border-[#0072CE]/35 text-[#3b82f6]'
                        }`}
                      >
                        <ArrowDownToLine className="w-7 h-7" />
                      </div>
                      <h3 className="text-base font-bold text-white">
                        Arraste uma peça do Histórico para cá
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 max-w-md">
                        Solte qualquer lote da lista abaixo (ou clique sobre ele) para definir o status, a quantidade a ser separada e a localização exata.
                      </p>

                      {movFeedback && (
                        <div
                          className={`mt-4 px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border ${
                            movFeedback.tipo === 'sucesso'
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                              : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{movFeedback.texto}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleRegistrarMovimentacaoPeca} className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-[#0C0E14] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                            {catalogoDb[movItemArrastado.partNumber]?.imagem ? (
                              <img
                                src={catalogoDb[movItemArrastado.partNumber].imagem}
                                alt={movItemArrastado.partNumber}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <MapPin className="w-5 h-5 text-[#3b82f6]" />
                            )}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-blue-300">
                                #{movItemArrastado.codigo}
                              </span>
                              <span className="font-mono text-base font-bold text-white">
                                {movItemArrastado.partNumber}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-white/10 text-slate-200 text-[11px] font-semibold">
                                Lote total: {movItemArrastado.quantidade} un.
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {catalogoDb[movItemArrastado.partNumber]?.descricao || 'PEÇA NÃO CATALOGADA'} •{' '}
                              {catalogoDb[movItemArrastado.partNumber]?.modelo || 'PADRÃO'}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setMovItemArrastado(null);
                            setMovFeedback(null);
                          }}
                          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs text-slate-300 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Trocar Peça</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                            Status da Peça
                          </label>
                          <CustomDropdown
                            value={movStatusInput}
                            onChange={setMovStatusInput}
                            ariaLabel="Status da Peça"
                            options={[
                              { value: 'apta', label: 'Apta para Uso' },
                              { value: 'confinamento', label: 'Em Confinamento (Verificação)' },
                            ]}
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              Quantidade a Separar (un.)
                            </label>
                            <button
                              type="button"
                              onClick={() => setMovQtdInput(String(movItemArrastado.quantidade))}
                              className="text-[10px] font-semibold text-[#3b82f6] hover:underline cursor-pointer"
                            >
                              Lote inteiro ({movItemArrastado.quantidade})
                            </button>
                          </div>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={movQtdInput}
                            onChange={(e) => setMovQtdInput(e.target.value.replace(/\D/g, ''))}
                            placeholder={`Máx: ${movItemArrastado.quantidade}`}
                            className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] rounded-xl py-3 px-3.5 text-sm font-mono text-white outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                            Localização Exata
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={movLocalInput}
                            onChange={(e) => setMovLocalInput(e.target.value)}
                            placeholder="Ex: RUA B • BOX 04"
                            className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] rounded-xl py-3 px-3.5 text-sm text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          maxLength={160}
                          value={movObsInput}
                          onChange={(e) => setMovObsInput(e.target.value)}
                          placeholder="Observação opcional (ex: separação parcial para linha 2)"
                          className="flex-1 bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] rounded-xl py-3 px-4 text-xs text-white outline-none"
                        />
                        <button
                          type="submit"
                          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] hover:from-[#0080E6] hover:to-[#0062B3] text-white text-xs font-semibold shadow-[0_8px_20px_rgba(0,114,206,0.35)] transition-all cursor-pointer shrink-0"
                        >
                          Salvar Alterações da Peça
                        </button>
                      </div>

                      {movFeedback && (
                        <div
                          className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                            movFeedback.tipo === 'sucesso'
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                              : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{movFeedback.texto}</span>
                        </div>
                      )}
                    </form>
                  )}
                </div>
                )}

                <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-base font-bold text-white">Peças do Histórico (Arraste para Editar)</h3>
                      <p className="text-[11px] text-slate-400">
                        Segure e arraste qualquer item abaixo para o quadro superior ou clique para selecionar
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex bg-[#0C0E14]/90 border border-white/10 rounded-xl p-1 w-fit">
                        {[
                          { id: 'todos', label: `Todos (${pecasPintadas.length})` },
                          {
                            id: 'apta',
                            label: `Aptas (${movimentacoesPecas.filter((m) => m.status === 'apta').length})`,
                          },
                          {
                            id: 'confinamento',
                            label: `Confinamento (${
                              movimentacoesPecas.filter((m) => m.status === 'confinamento').length
                            })`,
                          },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setMovFiltroStatus(tab.id)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                              movFiltroStatus === tab.id
                                ? 'bg-[#0072CE] text-white'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full md:w-72">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={movBusca}
                          onChange={(e) => setMovBusca(e.target.value)}
                          placeholder="Buscar P/N, código ou local..."
                          className="w-full bg-[#0C0E14]/90 border border-white/15 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-[#0072CE]"
                        />
                      </div>
                    </div>
                  </div>

                  {listaHistoricoMov.length === 0 ? (
                    <div className="p-12 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
                      Nenhuma peça encontrada no histórico para o filtro selecionado.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {listaHistoricoMov.map((item) => {
                        const info = catalogoDb[item.partNumber];
                        const movReg = mapaMovPorHistId.get(item.id);
                        const emConfinamento = movReg?.status === 'confinamento';
                        const isSelecionado = movItemArrastado?.id === item.id;
                        const estaEditandoLocal = movReg && editandoLocalId === movReg.id;

                        return (
                          <div
                            key={item.id}
                            draggable={!isVisitante}
                            onDragStart={(e) => {
                              if (isVisitante) return;
                              e.dataTransfer.setData('text/plain', item.id);
                              e.dataTransfer.effectAllowed = 'move';
                            }}
                            onClick={() => {
                              if (!isVisitante) handleSelecionarPecaParaMovimentacao(item);
                            }}
                            className={`p-4 rounded-2xl border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                              isVisitante ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
                            } ${
                              isSelecionado
                                ? 'bg-[#0072CE]/20 border-[#0072CE] shadow-[0_0_25px_rgba(0,114,206,0.28)]'
                                : emConfinamento
                                ? 'bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent border-amber-500/45 shadow-[0_0_25px_rgba(245,158,11,0.15)]'
                                : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10'
                            }`}
                          >
                            <div className="flex items-start sm:items-center gap-4 min-w-0">
                              <div className="w-14 h-14 rounded-xl bg-[#0C0E14] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                                {info?.imagem ? (
                                  <img
                                    src={info.imagem}
                                    alt={item.partNumber}
                                    className="w-full h-full object-contain pointer-events-none"
                                  />
                                ) : emConfinamento ? (
                                  <ShieldAlert className="w-6 h-6 text-amber-400" />
                                ) : (
                                  <MapPin className="w-6 h-6 text-[#3b82f6]" />
                                )}
                              </div>

                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-blue-300">
                                    #{item.codigo}
                                  </span>
                                  <span className="font-mono text-base font-bold text-white">
                                    {item.partNumber}
                                  </span>
                                  <span className="px-2 py-0.5 rounded bg-white/10 text-white text-xs font-semibold">
                                    {movReg
                                      ? `${movReg.quantidade} / ${item.quantidade} un. separadas`
                                      : `${item.quantidade} un.`}
                                  </span>
                                  {movReg ? (
                                    emConfinamento ? (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-[11px] font-bold">
                                        <ShieldAlert className="w-3 h-3" />
                                        EM CONFINAMENTO
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold">
                                        <CheckCircle2 className="w-3 h-3" />
                                        APTA PARA USO
                                      </span>
                                    )
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-slate-300 text-[11px] font-semibold">
                                      Sem local definido
                                    </span>
                                  )}
                                </div>

                                <p className="text-xs text-slate-300 truncate">
                                  {info?.descricao || 'PEÇA NÃO CATALOGADA'}{' '}
                                  {info?.modelo ? <span className="text-slate-500">• {info.modelo}</span> : null}
                                </p>

                                <div
                                  className="flex flex-wrap items-center gap-2 pt-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {movReg ? (
                                    estaEditandoLocal ? (
                                      <div className="flex items-center gap-2">
                                        <input
                                          type="text"
                                          maxLength={80}
                                          value={novoLocalTemp}
                                          onChange={(e) => setNovoLocalTemp(e.target.value)}
                                          placeholder="Novo local exato..."
                                          className="bg-[#0C0E14] border border-[#0072CE] rounded-lg px-2.5 py-1 text-xs text-white outline-none"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => handleAtualizarLocalExato(movReg.id)}
                                          className="px-2.5 py-1 rounded-lg bg-[#0072CE] text-white text-xs font-semibold cursor-pointer"
                                        >
                                          Salvar
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setEditandoLocalId(null);
                                            setNovoLocalTemp('');
                                          }}
                                          className="px-2 py-1 rounded-lg bg-white/10 text-slate-300 text-xs cursor-pointer"
                                        >
                                          Cancelar
                                        </button>
                                      </div>
                                    ) : (
                                      <>
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0072CE]/15 border border-[#0072CE]/35 text-blue-200 text-xs font-semibold">
                                          <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                                          Local: {movReg.localExato}
                                        </span>
                                        {!isVisitante && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setEditandoLocalId(movReg.id);
                                              setNovoLocalTemp(movReg.localExato);
                                            }}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-300 hover:text-white text-[11px] font-medium transition-colors cursor-pointer"
                                          >
                                            <Pencil className="w-3 h-3" />
                                            <span>Atualizar Local</span>
                                          </button>
                                        )}
                                      </>
                                    )
                                  ) : (
                                    <span className="text-[11px] text-slate-400">
                                      Pintada em {item.dataPintura} às {item.horaPintura}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {movReg && !isVisitante ? (
                              <div
                                className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => handleAlterarStatusIntegridade(movReg.id, 'apta')}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                                    !emConfinamento
                                      ? 'bg-emerald-600/25 border-emerald-500 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
                                      : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-emerald-300'
                                  }`}
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Apta para Uso</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleAlterarStatusIntegridade(movReg.id, 'confinamento')}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                                    emConfinamento
                                      ? 'bg-amber-500/25 border-amber-500 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                                      : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-amber-300'
                                  }`}
                                >
                                  <ShieldAlert className="w-3.5 h-3.5" />
                                  <span>Confinamento</span>
                                </button>
                              </div>
                            ) : !movReg && !isVisitante ? (
                              <div className="text-[11px] font-semibold text-blue-300/90 shrink-0">
                                Arraste para cima ↗
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })()}
  );
}
