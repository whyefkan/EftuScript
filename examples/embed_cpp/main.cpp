// EftuScript C++ / Oyun Motoru Entegrasyon Örneği (v0.8.1)
// 1) Paylaşımlı kütüphaneyi ve .h başlığını üret:
//      eftu build --lib examples/game_math.eftu ./libgame.so
// 2) C++ ile derle ve çalıştır:
//      g++ -O2 examples/embed_cpp/main.cpp -L. -lgame -Wl,-rpath,. -o cpp_demo
//      ./cpp_demo

#include <iostream>

extern "C" {
    double eftu_calc_damage(double base_dmg, double crit_mult);
    double eftu_speed_mbps(double mb, double sec);
}

int main() {
    std::cout << "[C++ Host] Calling native EftuScript shared library...\n";
    double dmg = eftu_calc_damage(15.0, 2.0);
    double spd = eftu_speed_mbps(100.0, 4.0);
    std::cout << "  calc_damage(15, 2)   = " << dmg << "\n";
    std::cout << "  speed_mbps(100, 4)   = " << spd << " MB/s\n";
    return 0;
}
