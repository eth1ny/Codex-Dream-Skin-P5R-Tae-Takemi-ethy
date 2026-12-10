using System.Diagnostics;

namespace DreamSkin.ThemeManager;

public static class ThemeApplyCommand
{
    public static ProcessStartInfo Create(string stateRoot, string managerPath, SavedTheme selected)
    {
        var root = Path.GetFullPath(stateRoot);
        var engine = Path.Combine(root, "engine");
        var expectedManager = Path.Combine(engine, "assets", "theme-manager", "TakemiDreamSkin.ThemeManager.exe");
        if (!string.Equals(Path.GetFullPath(managerPath), expectedManager, StringComparison.OrdinalIgnoreCase))
            throw new StoreException("invalidEngine");
        var savedRoot = Path.Combine(root, "themes") + Path.DirectorySeparatorChar;
        var directory = Path.GetFullPath(selected.Directory);
        if (!directory.StartsWith(savedRoot, StringComparison.OrdinalIgnoreCase)) throw new StoreException("invalidData");
        SafeFiles.CheckPath(managerPath);
        SafeFiles.CheckTree(directory);
        var current = ThemeStore.ReadTheme(directory);
        if (!ThemeStore.SameThemeId(current.Id, selected.Id)) throw new StoreException("themeChanged");
        var script = Path.Combine(engine, "scripts", "start-dream-skin.ps1");
        SafeFiles.CheckPath(script);
        if (!File.Exists(script) || !File.Exists(expectedManager)) throw new StoreException("invalidEngine");
        var command = new ProcessStartInfo(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "WindowsPowerShell", "v1.0", "powershell.exe"))
        {
            UseShellExecute = false, CreateNoWindow = true, WindowStyle = ProcessWindowStyle.Hidden,
            WorkingDirectory = engine,
        };
        foreach (var argument in new[] { "-NoProfile", "-STA", "-ExecutionPolicy", "RemoteSigned", "-File", script,
            "-SavedThemeDirectory", directory, "-PromptRestart" }) command.ArgumentList.Add(argument);
        return command;
    }
}
