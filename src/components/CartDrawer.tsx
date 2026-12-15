import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { formatVND } from '../data/products';
import { CartItem, OrderReceipt } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 1500000;
const SHIPPING_FEE = 35000;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'receipt'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoFeedback, setPromoFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'receipt' && items.length > 0) {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = appliedPromo === 'VANDA10' ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const shipping =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'VANDA10') {
      setAppliedPromo('VANDA10');
      setPromoFeedback({
        type: 'success',
        message: 'Đã áp dụng mã VANDA10 (giảm 10% giá trị đơn hàng).',
      });
    } else {
      setPromoFeedback({
        type: 'error',
        message: 'Mã ưu đãi chưa đúng. Thử nhập VANDA10 để được giảm 10%.',
      });
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ nhận hàng.');
      return;
    }
    if (!/^[0-9+\s]{8,14}$/.test(phone.trim())) {
      setFormError('Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại.');
      return;
    }
    setFormError(null);

    const orderNumber = 'VD-' + Math.floor(1000 + Math.random() * 9000);
    const createdReceipt: OrderReceipt = {
      orderCode: orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      shipping,
      total,
      createdAt: new Date().toLocaleString('vi-VN'),
    };

    setReceipt(createdReceipt);
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
    setPromoFeedback(null);
    setStep('receipt');
  };

  const handleCloseDrawer = () => {
    if (step === 'receipt') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng và thanh toán"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-[#F9F8F6] h-full flex flex-col border-l border-[#E7E3DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E7E3DC] flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Quay lại giỏ hàng"
                className="p-1.5 -ml-1.5 text-[#57524C] hover:text-[#1C1917] rounded-md cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              {step === 'cart' && 'Giỏ hàng của bạn'}
              {step === 'checkout' && 'Thông tin giao hàng'}
              {step === 'receipt' && 'Xác nhận đơn hàng'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Đóng giỏ hàng"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#57524C] hover:text-[#1C1917] hover:bg-[#F1EFEA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'receipt' && receipt ? (
            <div className="space-y-6">
              <div className="p-5 rounded-lg bg-[#EEF4F0] border border-[#C6DBC9] space-y-2">
                <div className="flex items-center gap-2 text-[#234C33] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Đơn hàng #{receipt.orderCode} đã được tiếp nhận</span>
                </div>
                <p className="text-xs leading-relaxed text-[#2F4F3B]">
                  Xưởng Vân Da sẽ liên hệ xác nhận trong vòng 2 giờ làm việc và chuẩn bị đóng gói hộp quà kèm hướng dẫn bảo quản da.
                </p>
              </div>

              <div className="space-y-3 text-sm bg-white p-5 rounded-lg border border-[#E7E3DC]">
                <h3 className="font-semibold text-[#1C1917]">Chi tiết người nhận</h3>
                <dl className="space-y-1.5 text-[13px] text-[#57524C]">
                  <div className="flex justify-between gap-4">
                    <dt>Khách hàng</dt>
                    <dd className="text-[#1C1917] font-medium">{receipt.customerName}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Điện thoại</dt>
                    <dd className="text-[#1C1917] font-medium tabular-nums">{receipt.phone}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Địa chỉ</dt>
                    <dd className="text-[#1C1917] font-medium text-right">{receipt.address}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Thanh toán</dt>
                    <dd className="text-[#1C1917] font-medium">
                      {receipt.paymentMethod === 'cod'
                        ? 'Thanh toán khi nhận hàng (COD)'
                        : 'Chuyển khoản ngân hàng'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3 bg-white p-5 rounded-lg border border-[#E7E3DC]">
                <h3 className="text-sm font-semibold text-[#1C1917]">Sản phẩm đã đặt</h3>
                <ul className="divide-y divide-[#F1EFEA]">
                  {receipt.items.map((item) => (
                    <li key={item.id} className="py-2.5 flex justify-between gap-3 text-[13px]">
                      <div>
                        <p className="font-medium text-[#1C1917]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-[#6B655E]">
                          Màu {item.selectedColor.name}
                          {item.monogram ? ` · Khắc "${item.monogram}"` : ''}
                        </p>
                      </div>
                      <span className="font-medium text-[#1C1917] tabular-nums shrink-0">
                        {formatVND(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#E7E3DC] space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#57524C]">
                    <span>Tạm tính</span>
                    <span className="tabular-nums">{formatVND(receipt.subtotal)}</span>
                  </div>
                  {receipt.discount > 0 && (
                    <div className="flex justify-between text-[#2B4237]">
                      <span>Giảm giá (VANDA10)</span>
                      <span className="tabular-nums">-{formatVND(receipt.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#57524C]">
                    <span>Phí vận chuyển</span>
                    <span className="tabular-nums">
                      {receipt.shipping === 0 ? 'Miễn phí' : formatVND(receipt.shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-base text-[#1C1917] pt-2 border-t border-[#F1EFEA]">
                    <span>Tổng thanh toán</span>
                    <span className="tabular-nums">{formatVND(receipt.total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 text-sm font-medium text-[#F9F8F6] bg-[#1C1917] hover:bg-[#332E2A] rounded-md transition-colors cursor-pointer"
              >
                Tiếp tục xem bộ sưu tập
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag
                className="w-10 h-10 text-[#9B948B] stroke-[1.3] mb-4"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold text-[#1C1917] mb-1.5">
                Giỏ hàng đang trống
              </h3>
              <p className="text-sm text-[#6B655E] max-w-xs mb-6">
                Hãy chọn một chiếc ví da khâu tay phù hợp phong cách hoặc bộ sáp dưỡng da tự nhiên.
              </p>
              <a
                href="#bo-suu-tap"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors"
              >
                Khám phá bộ sưu tập
              </a>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-6">
              {/* Free shipping indicator */}
              <div className="p-3.5 rounded-md bg-[#F1EFEA] border border-[#E5E0D7] space-y-2">
                <p className="text-xs text-[#1C1917] font-medium">
                  {remainingForFreeShip === 0
                    ? 'Đơn hàng của bạn đã đủ điều kiện miễn phí vận chuyển toàn quốc.'
                    : `Mua thêm ${formatVND(remainingForFreeShip)} để được miễn phí vận chuyển.`}
                </p>
                <div className="h-1.5 w-full bg-[#DFDBD2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#6E242C] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* Itemized List */}
              <ul className="divide-y divide-[#E7E3DC]">
                {items.map((item) => (
                  <li key={item.id} className="py-4 flex gap-4">
                    <div className="w-20 h-16 rounded-md overflow-hidden bg-[#EFECE6] border border-[#E7E3DC] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#1C1917] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#6B655E] mt-0.5">
                            {item.selectedColor.name}
                            {item.monogram ? ` · Khắc chữ "${item.monogram}"` : ''}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Xóa ${item.name}`}
                          className="p-1 text-[#8E877E] hover:text-[#6E242C] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <div className="inline-flex items-center border border-[#DFDBD2] rounded bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label="Giảm số lượng"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#57524C] hover:text-[#1C1917] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#1C1917]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label="Tăng số lượng"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#57524C] hover:text-[#1C1917] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#1C1917] tabular-nums">
                          {formatVND(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo code form */}
              <form onSubmit={handleApplyPromo} className="space-y-2 pt-2 border-t border-[#E7E3DC]">
                <label
                  htmlFor="promo-code"
                  className="text-xs font-medium text-[#57524C] flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mã ưu đãi (thử mã VANDA10)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Nhập mã giảm giá..."
                    className="flex-1 px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md uppercase focus:outline-none focus:border-[#6E242C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium bg-[#1C1917] text-white rounded-md hover:bg-[#332E2A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Áp dụng
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-xs ${
                      promoFeedback.type === 'success'
                        ? 'text-[#2B4237]'
                        : 'text-[#9F2B2B]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </form>
            </div>
          ) : (
            /* Checkout Form */
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="p-3 text-xs rounded-md bg-[#FDF2F2] border border-[#EBC7C7] text-[#8E2424]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-medium text-[#1C1917] mb-1.5"
                >
                  Họ và tên người nhận *
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#6E242C]"
                />
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-xs font-medium text-[#1C1917] mb-1.5"
                >
                  Số điện thoại *
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0901 234 567"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#6E242C]"
                />
              </div>

              <div>
                <label
                  htmlFor="customer-address"
                  className="block text-xs font-medium text-[#1C1917] mb-1.5"
                >
                  Địa chỉ giao hàng chi tiết *
                </label>
                <textarea
                  id="customer-address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFDBD2] rounded-md focus:outline-none focus:border-[#6E242C]"
                />
              </div>

              <fieldset className="space-y-2 pt-2">
                <legend className="text-xs font-medium text-[#1C1917] mb-1.5">
                  Phương thức thanh toán
                </legend>
                <label className="flex items-start gap-3 p-3 rounded-md bg-white border border-[#DFDBD2] cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-0.5 accent-[#6E242C]"
                  />
                  <div>
                    <span className="block text-sm font-medium text-[#1C1917]">
                      Thanh toán khi nhận hàng (COD)
                    </span>
                    <span className="block text-xs text-[#6B655E]">
                      Kiểm tra chất da và đường khâu trước khi thanh toán.
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 rounded-md bg-white border border-[#DFDBD2] cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="mt-0.5 accent-[#6E242C]"
                  />
                  <div>
                    <span className="block text-sm font-medium text-[#1C1917]">
                      Chuyển khoản ngân hàng
                    </span>
                    <span className="block text-xs text-[#6B655E]">
                      Xưởng gửi mã VietQR sau khi xác nhận đơn hàng.
                    </span>
                  </div>
                </label>
              </fieldset>
            </form>
          )}
        </div>

        {/* Drawer Footer Summary & CTA */}
        {items.length > 0 && step !== 'receipt' && (
          <div className="p-6 bg-white border-t border-[#E7E3DC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#57524C]">
                <span>Tạm tính</span>
                <span className="tabular-nums">{formatVND(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2B4237]">
                  <span>Ưu đãi (VANDA10)</span>
                  <span className="tabular-nums">-{formatVND(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57524C]">
                <span>Phí giao hàng</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Miễn phí' : formatVND(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#1C1917] pt-2 border-t border-[#F1EFEA]">
                <span>Tổng cộng</span>
                <span className="tabular-nums">{formatVND(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors cursor-pointer"
              >
                Tiến hành đặt hàng
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors cursor-pointer"
              >
                Hoàn tất đơn hàng · {formatVND(total)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
