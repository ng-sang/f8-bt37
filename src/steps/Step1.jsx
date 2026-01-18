import FormInput from "../components/FormInput";

const Step1 = () => (
  <div className="animate-in fade-in duration-500 text-left">
    <h2 className="text-3xl font-bold mb-8 text-white">Thông tin cá nhân</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
      <FormInput label="Tên" name="firstName" placeholder="Vd: Anh" />
      <FormInput label="Họ" name="lastName" placeholder="Vd: Nguyễn" />
      <FormInput label="Tuổi" name="age" type="number" placeholder="Vd: 18" />
      <FormInput label="Email" name="email" placeholder="ten@vidu.com" />
    </div>
  </div>
);
export default Step1;
