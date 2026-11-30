// EftuScript + C++ Modern GTK3 Masaüstü Uygulaması
// Arayüz (Modern Koyu Tema GTK3 Pencere): C++ (sıfır -dev paketi, dlopen ile dinamik GTK3)
// Arka Plan Motoru (Hesaplama & Raporlama): %100 EftuScript Native Binary (bin/eftu_worker)

#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <dlfcn.h>
#include <iostream>
#include <string>

// Minimal GTK3 / GObject C ABI declarations (loaded dynamically at runtime)
typedef void* GtkWidget;
typedef void* GtkCssProvider;
typedef void* GdkScreen;
typedef unsigned long gulong;
typedef int gboolean;
typedef unsigned int guint;
typedef void (*GCallback)(void);

struct GtkAPI {
    void (*init)(int*, char***);
    void (*main)(void);
    void (*main_quit)(void);
    GtkWidget (*window_new)(int);
    void (*window_set_title)(GtkWidget, const char*);
    void (*window_set_default_size)(GtkWidget, int, int);
    void (*window_set_position)(GtkWidget, int);
    void (*container_set_border_width)(GtkWidget, guint);
    void (*container_add)(GtkWidget, GtkWidget);
    GtkWidget (*box_new)(int, int);
    void (*box_pack_start)(GtkWidget, GtkWidget, gboolean, gboolean, guint);
    GtkWidget (*label_new)(const char*);
    void (*label_set_text)(GtkWidget, const char*);
    void (*label_set_xalign)(GtkWidget, float);
    GtkWidget (*entry_new)(void);
    void (*entry_set_text)(GtkWidget, const char*);
    const char* (*entry_get_text)(GtkWidget);
    GtkWidget (*button_new_with_label)(const char*);
    void (*widget_show_all)(GtkWidget);
    void* (*widget_get_style_context)(GtkWidget);
    void (*style_context_add_class)(void*, const char*);
    GtkCssProvider (*css_provider_new)(void);
    gboolean (*css_provider_load_from_data)(GtkCssProvider, const char*, long, void**);
    GdkScreen (*screen_get_default)(void);
    void (*style_context_add_provider_for_screen)(GdkScreen, void*, guint);
    gulong (*signal_connect_data)(void*, const char*, GCallback, void*, void*, int);
};

static GtkAPI gtk;

struct AppState {
    GtkWidget name_entry;
    GtkWidget jobs_entry;
    GtkWidget output_label;
};

static std::string run_eftu_worker(const std::string& user, int jobs) {
    if (jobs < 1) jobs = 1;
    if (jobs > 1000) jobs = 1000;
    std::string safe_user = user.empty() ? "Efkan" : user;
    for (char& c : safe_user) {
        if (c == '"' || c == '`' || c == '$' || c == ';') c = ' ';
    }
    std::string cmd = "/home/efkanki/Desktop/EftuScript/bin/eftu_worker \"" + safe_user + "\" " + std::to_string(jobs);
    FILE* pipe = popen(cmd.c_str(), "r");
    if (!pipe) return "Hata: EftuScript motoru başlatılamadı!";
    std::string result;
    char buf[256];
    while (fgets(buf, sizeof(buf), pipe)) {
        result += buf;
    }
    pclose(pipe);
    return result;
}

static void on_run_clicked(GtkWidget, void* data) {
    AppState* st = static_cast<AppState*>(data);
    const char* name = gtk.entry_get_text(st->name_entry);
    const char* jobs_str = gtk.entry_get_text(st->jobs_entry);
    int jobs = std::atoi(jobs_str ? jobs_str : "5");
    if (jobs <= 0) jobs = 5;

    std::string report = run_eftu_worker(name ? name : "Efkan", jobs);
    gtk.label_set_text(st->output_label, report.c_str());
}

static void on_destroy(GtkWidget, void*) {
    gtk.main_quit();
}

template <typename T>
static bool load_sym(void* lib, const char* name, T& fn) {
    fn = reinterpret_cast<T>(dlsym(lib, name));
    return fn != nullptr;
}

int main(int argc, char** argv) {
    void* libgtk = dlopen("libgtk-3.so.0", RTLD_LAZY);
    void* libgobj = dlopen("libgobject-2.0.so.0", RTLD_LAZY);
    if (!libgtk || !libgobj) {
        std::cerr << "GTK3 yüklenemedi, terminal modunda çalışıyor:\n\n";
        std::cout << run_eftu_worker("Efkan", 5);
        return 0;
    }

    bool ok = true;
    ok &= load_sym(libgtk, "gtk_init", gtk.init);
    ok &= load_sym(libgtk, "gtk_main", gtk.main);
    ok &= load_sym(libgtk, "gtk_main_quit", gtk.main_quit);
    ok &= load_sym(libgtk, "gtk_window_new", gtk.window_new);
    ok &= load_sym(libgtk, "gtk_window_set_title", gtk.window_set_title);
    ok &= load_sym(libgtk, "gtk_window_set_default_size", gtk.window_set_default_size);
    ok &= load_sym(libgtk, "gtk_window_set_position", gtk.window_set_position);
    ok &= load_sym(libgtk, "gtk_container_set_border_width", gtk.container_set_border_width);
    ok &= load_sym(libgtk, "gtk_container_add", gtk.container_add);
    ok &= load_sym(libgtk, "gtk_box_new", gtk.box_new);
    ok &= load_sym(libgtk, "gtk_box_pack_start", gtk.box_pack_start);
    ok &= load_sym(libgtk, "gtk_label_new", gtk.label_new);
    ok &= load_sym(libgtk, "gtk_label_set_text", gtk.label_set_text);
    ok &= load_sym(libgtk, "gtk_label_set_xalign", gtk.label_set_xalign);
    ok &= load_sym(libgtk, "gtk_entry_new", gtk.entry_new);
    ok &= load_sym(libgtk, "gtk_entry_set_text", gtk.entry_set_text);
    ok &= load_sym(libgtk, "gtk_entry_get_text", gtk.entry_get_text);
    ok &= load_sym(libgtk, "gtk_button_new_with_label", gtk.button_new_with_label);
    ok &= load_sym(libgtk, "gtk_widget_show_all", gtk.widget_show_all);
    ok &= load_sym(libgtk, "gtk_widget_get_style_context", gtk.widget_get_style_context);
    ok &= load_sym(libgtk, "gtk_style_context_add_class", gtk.style_context_add_class);
    ok &= load_sym(libgtk, "gtk_css_provider_new", gtk.css_provider_new);
    ok &= load_sym(libgtk, "gtk_css_provider_load_from_data", gtk.css_provider_load_from_data);
    ok &= load_sym(libgtk, "gdk_screen_get_default", gtk.screen_get_default);
    ok &= load_sym(libgtk, "gtk_style_context_add_provider_for_screen", gtk.style_context_add_provider_for_screen);
    ok &= load_sym(libgobj, "g_signal_connect_data", gtk.signal_connect_data);
    if (!ok) {
        std::cerr << "GTK3 sembolleri yüklenemedi!\n";
        return 1;
    }

    gtk.init(&argc, &argv);

    // Modern EftuScript Dark Theme CSS (Indigo + Ruby Crimson)
    const char* css = R"(
        window { background-color: #0F0E1D; color: #F1F5F9; font-family: Sans; }
        .title { font-size: 20px; font-weight: bold; color: #E2E8F0; margin-bottom: 2px; }
        .subtitle { font-size: 12px; color: #94A3B8; margin-bottom: 12px; }
        .field-label { font-size: 13px; color: #CBD5E1; font-weight: bold; }
        entry {
            background-color: #1A1833; color: #FFFFFF;
            border: 1px solid #3B49DF; border-radius: 8px;
            padding: 8px 12px; font-size: 14px;
        }
        button.run-btn {
            background-image: linear-gradient(135deg, #3B49DF, #E11D48);
            color: #FFFFFF; font-weight: bold; font-size: 14px;
            border: none; border-radius: 10px; padding: 10px 16px;
            margin-top: 8px; margin-bottom: 8px;
        }
        button.run-btn:hover { opacity: 0.92; }
        .output-card {
            background-color: #16142B; color: #E2E8F0;
            border: 1px solid #2D2A54; border-radius: 10px;
            padding: 14px; font-family: Monospace; font-size: 13px;
        }
    )";

    GtkCssProvider prov = gtk.css_provider_new();
    gtk.css_provider_load_from_data(prov, css, -1, nullptr);
    gtk.style_context_add_provider_for_screen(gtk.screen_get_default(), prov, 600);

    GtkWidget win = gtk.window_new(0); // GTK_WINDOW_TOPLEVEL
    gtk.window_set_title(win, "EftuScript + C++ Native Demo");
    gtk.window_set_default_size(win, 460, 400);
    gtk.window_set_position(win, 1); // GTK_WIN_POS_CENTER
    gtk.container_set_border_width(win, 20);

    GtkWidget vbox = gtk.box_new(1, 8); // GTK_ORIENTATION_VERTICAL
    gtk.container_add(win, vbox);

    GtkWidget title = gtk.label_new("EftuScript + C++ Native Demo");
    gtk.label_set_xalign(title, 0.0f);
    gtk.style_context_add_class(gtk.widget_get_style_context(title), "title");
    gtk.box_pack_start(vbox, title, 0, 0, 0);

    GtkWidget sub = gtk.label_new("Arayüz: C++ (GTK3)  •  Arka Plan Motoru: EftuScript (17 KB Native)");
    gtk.label_set_xalign(sub, 0.0f);
    gtk.style_context_add_class(gtk.widget_get_style_context(sub), "subtitle");
    gtk.box_pack_start(vbox, sub, 0, 0, 0);

    GtkWidget lbl1 = gtk.label_new("Kullanıcı Adı:");
    gtk.label_set_xalign(lbl1, 0.0f);
    gtk.style_context_add_class(gtk.widget_get_style_context(lbl1), "field-label");
    gtk.box_pack_start(vbox, lbl1, 0, 0, 0);

    GtkWidget name_entry = gtk.entry_new();
    gtk.entry_set_text(name_entry, "Efkan");
    gtk.box_pack_start(vbox, name_entry, 0, 0, 0);

    GtkWidget lbl2 = gtk.label_new("Paralel Görev Sayısı:");
    gtk.label_set_xalign(lbl2, 0.0f);
    gtk.style_context_add_class(gtk.widget_get_style_context(lbl2), "field-label");
    gtk.box_pack_start(vbox, lbl2, 0, 0, 0);

    GtkWidget jobs_entry = gtk.entry_new();
    gtk.entry_set_text(jobs_entry, "5");
    gtk.box_pack_start(vbox, jobs_entry, 0, 0, 0);

    GtkWidget btn = gtk.button_new_with_label("EftuScript Motorunu Çalıştır");
    gtk.style_context_add_class(gtk.widget_get_style_context(btn), "run-btn");
    gtk.box_pack_start(vbox, btn, 0, 0, 0);

    std::string initial = run_eftu_worker("Efkan", 5);
    GtkWidget out_lbl = gtk.label_new(initial.c_str());
    gtk.label_set_xalign(out_lbl, 0.0f);
    gtk.style_context_add_class(gtk.widget_get_style_context(out_lbl), "output-card");
    gtk.box_pack_start(vbox, out_lbl, 1, 1, 0);

    static AppState state;
    state.name_entry = name_entry;
    state.jobs_entry = jobs_entry;
    state.output_label = out_lbl;

    gtk.signal_connect_data(btn, "clicked", reinterpret_cast<GCallback>(on_run_clicked), &state, nullptr, 0);
    gtk.signal_connect_data(win, "destroy", reinterpret_cast<GCallback>(on_destroy), nullptr, nullptr, 0);

    gtk.widget_show_all(win);
    gtk.main();
    return 0;
}
