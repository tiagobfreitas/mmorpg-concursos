import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, QrCode, Smartphone, CreditCard } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface QRCodeDoacaoProps {
  valor: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function QRCodeDoacao({ valor, onConfirm, onCancel }: QRCodeDoacaoProps) {
  const [pixCopiado, setPixCopiado] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  
  // Gerar chave PIX fictícia (em produção, viria do backend)
  const chavePix = `00020126580014br.gov.bcb.pix0136${Math.random().toString(36).substring(2, 38)}52040000530398654${(valor / 100).toFixed(2)}5802BR5925PROJETO AMAI - VINILCE6009SAO PAULO62070503***63041D3A`;

  useEffect(() => {
    // Gerar QR Code usando API pública
    const qrCodeData = encodeURIComponent(chavePix);
    setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${qrCodeData}`);
  }, [chavePix]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    }).format(value / 100);
  };

  const copiarChavePix = () => {
    navigator.clipboard.writeText(chavePix);
    setPixCopiado(true);
    toast.success('Chave PIX copiada!');
    setTimeout(() => setPixCopiado(false), 3000);
  };

  const simularPagamento = () => {
    toast.success('Simulando pagamento PIX...');
    setTimeout(() => {
      onConfirm();
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
          <QrCode className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-white mb-2">Doar via PIX</h3>
        <div className="text-green-400 text-3xl font-bold mb-2">
          {formatCurrency(valor)}
        </div>
        <p className="text-white/70 text-sm">
          Escaneie o QR Code ou copie o código PIX
        </p>
      </div>

      {/* QR Code */}
      <div className="bg-white rounded-2xl p-6">
        <div className="flex flex-col items-center">
          <img 
            src={qrCodeUrl} 
            alt="QR Code PIX"
            className="w-64 h-64 mb-4"
          />
          <div className="flex items-center gap-2 text-gray-700">
            <Smartphone className="w-4 h-4" />
            <span className="text-sm">Abra seu app de pagamentos e escaneie</span>
          </div>
        </div>
      </div>

      {/* Pix Copia e Cola */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
        <h4 className="text-white mb-3 flex items-center gap-2">
          <Copy className="w-4 h-4" />
          Pix Copia e Cola
        </h4>
        <div className="bg-white/10 rounded-lg p-3 mb-3 break-all text-white/70 text-xs font-mono">
          {chavePix}
        </div>
        <Button
          onClick={copiarChavePix}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          {pixCopiado ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copiado!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copiar Código PIX
            </>
          )}
        </Button>
      </div>

      {/* Instruções */}
      <div className="bg-blue-500/20 border border-blue-500/30 rounded-xl p-4">
        <h4 className="text-white text-sm mb-2">📱 Como pagar:</h4>
        <ol className="text-white/70 text-xs space-y-1 list-decimal list-inside">
          <li>Abra o app do seu banco</li>
          <li>Escolha PIX → Ler QR Code ou Pix Copia e Cola</li>
          <li>Confirme o valor de {formatCurrency(valor)}</li>
          <li>Finalize o pagamento</li>
        </ol>
      </div>

      {/* Beneficiário */}
      <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4">
        <div className="text-white/70 text-xs mb-1">Beneficiário:</div>
        <div className="text-white font-bold text-lg">PROJETO AMAI</div>
        <div className="text-white/70 text-sm">Diretora: Vinilce</div>
        <div className="text-green-400 text-xs mt-2">
          ✓ Instituição verificada
        </div>
      </div>

      {/* Botões de ação */}
      <div className="flex gap-3">
        <Button
          onClick={onCancel}
          variant="outline"
          className="flex-1 border-white/20 text-white hover:bg-white/10"
        >
          Cancelar
        </Button>
        <Button
          onClick={simularPagamento}
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          Simular Pagamento
        </Button>
      </div>

      {/* Aviso */}
      <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3 text-center">
        <p className="text-yellow-300 text-xs">
          ⚠️ Este é um ambiente de demonstração. Use "Simular Pagamento" para testar.
        </p>
      </div>
    </div>
  );
}
