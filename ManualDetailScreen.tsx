interface ManualDetailScreenProps {
  onNavigate: (screen: string) => void;
  mode: 'elderly' | 'family';
  manualType: 'getting-started' | 'exercise' | 'health-tracking' | 'family-connect';
}

export function ManualDetailScreen({ onNavigate, mode, manualType }: ManualDetailScreenProps) {
  const isElderly = mode === 'elderly';

  const manualContent = {
    'getting-started': {
      title: 'เริ่มต้นใช้งาน',
      icon: '🚀',
      color: '#4a90e2',
      steps: [
        {
          title: 'เลือกโหมดการใช้งาน',
          description: 'เลือกว่าคุณเป็นผู้สูงอายุหรือลูกหลาน',
          details: [
            'กดเลือก "ผู้สูงอายุ" หากคุณอายุ 55-80 ปี',
            'กดเลือก "ลูกหลาน" หากคุณต้องการดูแลพ่อแม่',
            'สามารถเปลี่ยนโหมดได้ในหน้าตั้งค่า'
          ]
        },
        {
          title: 'ทำความรู้จักหน้าหลัก',
          description: 'เรียนรู้การใช้งานพื้นฐาน',
          details: [
            'ปุ่มออกกำลังกาย - เริ่มการออกกำลังกาย',
            'ปุ่มบันทึกสุขภาพ - บันทึกข้อมูลสุขภาพ',
            'ปุ่มติดต่อครอบครัว - สื่อสารกับลูกหลาน'
          ]
        },
        {
          title: 'ตั้งค่าการแจ้งเตือน',
          description: 'ปรับการแจ้งเตือนตามความต้องการ',
          details: [
            'เข้าไปในหน้าตั้งค่า',
            'เลือกประเภทการแจ้งเตือนที่ต้องการ',
            'กดเปิด/ปิดการแจ้งเตือนแต่ละประเภท'
          ]
        }
      ]
    },
    'exercise': {
      title: 'การออกกำลังกาย',
      icon: '🧘‍♂️',
      color: '#81c784',
      steps: [
        {
          title: 'เลือกประเภทการออกกำลังกาย',
          description: 'เลือกแบบที่เหมาะกับคุณ',
          details: [
            'เดินเร็ว - เหมาะสำหรับผู้เริ่มต้น',
            'โยคะ - ดีต่อความยืดหยุ่น',
            'ยืดเหยียด - ช่วยผ่อนคลาย',
            'แอโรบิก - เพิ่มความแข็งแรง'
          ]
        },
        {
          title: 'ตั้งเวลาและความยาก',
          description: 'กำหนดระยะเวลาและระดับ',
          details: [
            'เริ่มต้นที่ 10-15 นาที',
            'เลือกระดับง่ายสำหรับผู้เริ่มต้น',
            'ค่อยๆ เพิ่มความยากขึ้นเรื่อยๆ',
            'พักผ่อนให้เพียงพอระหว่างออกกำลังกาย'
          ]
        },
        {
          title: 'บันทึกและติดตามผล',
          description: 'ระบบจะบันทึกอัตโนมัติ',
          details: [
            'ดูประวัติการออกกำลังกาย',
            'ตรวจสอบความก้าวหน้า',
            'แชร์ความสำเร็จกับครอบครัว',
            'รับคำแนะนำจากระบบ'
          ]
        }
      ]
    },
    'health-tracking': {
      title: 'บันทึกสุขภาพ',
      icon: '📊',
      color: '#ff9800',
      steps: [
        {
          title: 'วัดและบันทึกค่าสุขภาพ',
          description: 'บันทึกข้อมูลสุขภาพประจำวัน',
          details: [
            'ความดันโลหิต - วัดเช้า-เย็น',
            'น้ำหนัก - วัดตอนเช้า',
            'อัตราการเต้นหัวใจ - วัดขณะพัก',
            'ระดับน้ำตาล - ตามคำแนะนำแพทย์'
          ]
        },
        {
          title: 'ดูกราฟและแนวโน้ม',
          description: 'ติดตามการเปลี่ยนแปลง',
          details: [
            'ดูกราฟรายวัน รายสัปดาห์ รายเดือน',
            'เปรียบเทียบกับเกณฑ์มาตรฐาน',
            'รับการแจ้งเตือนเมื่อค่าผิดปกติ',
            'แชร์ข้อมูลกับแพทย์'
          ]
        },
        {
          title: 'ตั้งเป้าหมายสุขภาพ',
          description: 'วางแผนและติดตามเป้าหมาย',
          details: [
            'ตั้งเป้าน้ำหนัก',
            'กำหนดเป้าความดันโลหิต',
            'ติดตามความก้าวหน้า',
            'รับกำลังใจจากครอบครัว'
          ]
        }
      ]
    },
    'family-connect': {
      title: 'เชื่อมต่อครอบครัว',
      icon: '👨‍👩‍👧‍👦',
      color: '#f44336',
      steps: [
        {
          title: 'แชทกับครอบครัว',
          description: 'สื่อสารผ่านข้อความ',
          details: [
            'เลือกคนที่ต้องการคุย',
            'พิมพ์ข้อความหรือส่งภาพ',
            'ส่งข้อความด่วนเมื่อมีเหตุฉุกเฉิน',
            'ดูว่าใครอ่านข้อความแล้ว'
          ]
        },
        {
          title: 'วิดีโอคอล',
          description: 'พูดคุยแบบเห็นหน้า',
          details: [
            'กดปุ่มวิดีโอคอล',
            'รอให้อีกฝ่ายรับสาย',
            'สามารถปิดกล้องได้ถ้าต้องการ',
            'กดปุ่มแดงเมื่อต้องการวางสาย'
          ]
        },
        {
          title: 'แชร์ข้อมูลสุขภาพ',
          description: 'ให้ครอบครัวติดตาม',
          details: [
            'ครอบครัวจะเห็นการออกกำลังกาย',
            'แชร์ค่าสุขภาพที่บันทึก',
            'ส่งการแจ้งเตือนอัตโนมัติ',
            'รับกำลังใจและคำแนะนำ'
          ]
        }
      ]
    }
  };

  const content = manualContent[manualType];

  return (
    <div className="min-h-screen bg-[#f0f8ff] flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('manual')}
            className={`bg-gray-100 rounded-full flex items-center justify-center active:scale-95 transition-transform ${
              isElderly ? 'w-14 h-14' : 'w-12 h-12'
            }`}
          >
            <svg viewBox="0 0 24 24" className={isElderly ? 'w-7 h-7' : 'w-6 h-6'} fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="flex-1">
            <h1 className={`font-semibold text-[#333] ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
              {content.title}
            </h1>
            <p className={`text-[#666] ${isElderly ? 'text-xl' : 'text-base'}`}>
              คำแนะนำทีละขั้นตอน
            </p>
          </div>

          <div 
            className={`rounded-full flex items-center justify-center ${
              isElderly ? 'w-14 h-14 text-3xl' : 'w-12 h-12 text-2xl'
            }`}
            style={{ backgroundColor: content.color + '20' }}
          >
            {content.icon}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto pb-8">
        {/* Introduction Card */}
        <div 
          className="rounded-3xl p-6 sm:p-8 mb-6 shadow-lg"
          style={{ background: `linear-gradient(135deg, ${content.color} 0%, ${content.color}dd 100%)` }}
        >
          <div className="text-center text-white">
            <div className={`mx-auto mb-4 ${isElderly ? 'text-6xl' : 'text-5xl'}`}>
              {content.icon}
            </div>
            <h2 className={`font-bold mb-3 ${isElderly ? 'text-3xl' : 'text-2xl'}`}>
              {content.title}
            </h2>
            <p className={`opacity-90 leading-relaxed ${isElderly ? 'text-xl' : 'text-lg'}`}>
              ทำตามขั้นตอนเหล่านี้เพื่อใช้งานได้อย่างมีประสิทธิภาพ
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {content.steps.map((step, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              {/* Step Header */}
              <div 
                className="p-6"
                style={{ backgroundColor: content.color + '10' }}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className={`rounded-full flex items-center justify-center flex-shrink-0 ${
                      isElderly ? 'w-14 h-14' : 'w-12 h-12'
                    }`}
                    style={{ backgroundColor: content.color }}
                  >
                    <span className={`font-bold text-white ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold text-[#333] mb-2 ${isElderly ? 'text-2xl' : 'text-xl'}`}>
                      {step.title}
                    </h3>
                    <p className={`text-[#666] leading-relaxed ${isElderly ? 'text-lg' : 'text-base'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Step Details */}
              <div className="p-6 pt-4">
                <div className="space-y-3">
                  {step.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <svg viewBox="0 0 24 24" className={isElderly ? 'w-6 h-6' : 'w-5 h-5'} fill="none" stroke={content.color} strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <p className={`text-[#333] leading-relaxed flex-1 ${isElderly ? 'text-lg' : 'text-base'}`}>
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Tutorial Section */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className={`rounded-full flex items-center justify-center ${
              isElderly ? 'w-14 h-14' : 'w-12 h-12'
            }`} style={{ backgroundColor: content.color }}>
              <svg viewBox="0 0 24 24" className={isElderly ? 'w-7 h-7' : 'w-6 h-6'} fill="white">
                <path d="M5 3l14 9-14 9V3z"/>
              </svg>
            </div>
            <h2 className={`font-semibold text-[#333] ${isElderly ? 'text-2xl' : 'text-xl'}`}>
              วิดีโอสอนใช้งาน
            </h2>
          </div>
          
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-4">
            <div className="text-center">
              <div 
                className={`mx-auto mb-3 rounded-full flex items-center justify-center ${
                  isElderly ? 'w-16 h-16' : 'w-14 h-14'
                }`}
                style={{ backgroundColor: content.color }}
              >
                <svg viewBox="0 0 24 24" className={isElderly ? 'w-9 h-9' : 'w-8 h-8'} fill="white">
                  <path d="M5 3l14 9-14 9V3z"/>
                </svg>
              </div>
              <p className={`text-[#666] ${isElderly ? 'text-lg' : 'text-base'}`}>
                คลิกเพื่อดูวิดีโอ
              </p>
            </div>
          </div>
          
          <p className={`text-[#666] text-center ${isElderly ? 'text-base' : 'text-sm'}`}>
            ระยะเวลา: 5-7 นาที
          </p>
        </div>

        {/* Tips Section */}
        <div className="mt-6 bg-[#fff3e0] rounded-3xl p-6 border-2 border-[#ffb74d]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#ff9800] rounded-full flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold text-[#e65100] mb-2 ${isElderly ? 'text-xl' : 'text-lg'}`}>
                💡 เคล็ดลับ
              </h3>
              <p className={`text-[#e65100] leading-relaxed ${isElderly ? 'text-base' : 'text-sm'}`}>
                หากมีข้อสงสัยหรือต้องการความช่วยเหลือ สามารถติดต่อทีมงานได้ตลอด 24 ชั่วโมง
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <button
            onClick={() => {
              if (manualType === 'exercise') {
                onNavigate('exercise');
              } else if (manualType === 'health-tracking') {
                onNavigate('health');
              } else if (manualType === 'family-connect') {
                onNavigate('family');
              } else {
                onNavigate('home');
              }
            }}
            className={`w-full text-white rounded-2xl font-semibold shadow-lg active:scale-95 transition-transform ${
              isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
            }`}
            style={{ backgroundColor: content.color }}
          >
            ลองใช้งานเลย
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className={`w-full bg-white text-[#666] border-2 border-gray-200 rounded-2xl font-semibold active:scale-95 transition-transform ${
              isElderly ? 'py-4 text-xl' : 'py-3 text-lg'
            }`}
          >
            ติดต่อขอความช่วยเหลือ
          </button>
        </div>
      </div>
    </div>
  );
}
