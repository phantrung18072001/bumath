import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Target, BookOpen, Zap, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Target, title: "Lộ trình cá nhân", desc: "Chọn trường chuyên → nhận lộ trình học phù hợp", iconBg: "bg-sky-100 dark:bg-sky-900/40", iconColor: "text-sky-600 dark:text-sky-400" },
  { icon: BookOpen, title: "Từ cơ bản đến đỗ chuyên", desc: "Xây nền vững chắc, tiến dần đến mức độ thi chuyên", iconBg: "bg-emerald-100 dark:bg-emerald-900/40", iconColor: "text-emerald-600 dark:text-emerald-400" },
  { icon: Zap, title: "Toàn bộ chuyên đề cần thiết", desc: "Bao phủ đầy đủ các chuyên đề trọng tâm trong đề thi chuyên", iconBg: "bg-amber-100 dark:bg-amber-900/40", iconColor: "text-amber-600 dark:text-amber-400" },
  { icon: CheckCircle, title: "Luyện tập và sửa lỗi", desc: "Bài tập có chọn lọc, phân tích lỗi sai và hướng dẫn khắc phục", iconBg: "bg-violet-100 dark:bg-violet-900/40", iconColor: "text-violet-600 dark:text-violet-400" },
];

const IntensiveSection = () => {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-20">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              <Trophy className="h-4 w-4" /> Chương trình đặc biệt
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Ôn thi chuyên <span className="text-primary">cấp tốc</span>
            </h2>
            <p className="mb-6 text-muted-foreground">
              Chương trình luyện thi chuyên Toán được thiết kế riêng cho từng trường,
              kết hợp video bài giảng chuyên sâu, bộ đề thi thử và trợ giảng chấm bài tay.
            </p>
            <Link to="/danh-muc?lop=advanced">
              <Button size="lg" className="shadow-lg shadow-primary/25">
                Xem khóa học ôn chuyên
              </Button>
            </Link>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${f.iconBg} ${f.iconColor} transition-colors duration-200`}>
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 font-bold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tứ trụ text block — D-01, LAND-03, NAV-01 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-10 rounded-2xl border bg-card p-5 shadow-sm"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
            <Trophy className="h-3.5 w-3.5" />
            Tứ trụ trường chuyên
          </div>
          <p className="text-sm font-normal leading-relaxed text-muted-foreground">
            Lộ trình chuyên biệt cho học sinh nhắm đến{' '}
            <span className="font-bold text-foreground">Phổ thông năng khiếu</span>,{' '}
            <span className="font-bold text-foreground">Chuyên ngoại ngữ</span>,{' '}
            <span className="font-bold text-foreground">Chuyên sư phạm</span> và{' '}
            <span className="font-bold text-foreground">Khoa học tự nhiên</span>{' '}
            — 4 trường chuyên Toán hàng đầu Việt Nam.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default IntensiveSection;
