import { useRef, useState, useEffect } from "react";
import type { ChangeEvent, PointerEvent } from "react";
import { FolderOpen, Clock, Moon, Settings, Sun } from "lucide-react";
import { uploadLog } from "../../services/logservice";
import { openFolder } from "../../services/folderService";
import { useAppDispatch } from "../../store/hooks";
import { addLogFile } from "../../store/logFileSlice";
import type { FolderNode } from "../../types/explorer";
import FolderPathInput from "./FolderPathInput";
import ExplorerTree from "./ExplorerTree";

type SidebarProps = {
	width: number;
	onResizeStart: (event: PointerEvent<HTMLDivElement>) => void;
};

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "log-reader-theme";

function getInitialTheme(): Theme {
	const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

	if (savedTheme === "light" || savedTheme === "dark") {
		return savedTheme;
	}

	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function Sidebar({ width, onResizeStart }: SidebarProps) {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [isUploading, setIsUploading] = useState(false);
	const [rootFolder, setRootFolder] = useState<FolderNode | null>(null);
	const [theme, setTheme] = useState<Theme>(getInitialTheme);
	const dispatch = useAppDispatch();
	const LAST_FOLDER_PATH_KEY = "logreader:lastFolderPath";
	const isDarkTheme = theme === "dark";

	const openFilePicker = () => {
		fileInputRef.current?.click();
	};

	const toggleTheme = () => {
		setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
	};

	useEffect(() => {
		const root = document.documentElement;

		root.classList.toggle("dark", isDarkTheme);
		root.dataset.theme = theme;
		root.style.colorScheme = theme;
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	}, [isDarkTheme, theme]);

	const handleOpenFolder = async (path: string) => {
		try {
			const folder = await openFolder(path);

			if ("type" in folder && folder.type === "folder") {
				setRootFolder(folder);
				localStorage.setItem(LAST_FOLDER_PATH_KEY, path);
				return true;
			}
		} catch (error) {
			console.error("Failed to open folder:", error);
			localStorage.removeItem(LAST_FOLDER_PATH_KEY);
		}

		return false;
	};

	useEffect(() => {
		const savedPath = localStorage.getItem(LAST_FOLDER_PATH_KEY);
		if (savedPath) {
			handleOpenFolder(savedPath);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];

		if (!file) return;

		setIsUploading(true);

		try {
			//upload log function which sends the file to backend 
			const uploadedLog = await uploadLog(file);

			// stores the current file and active file to redux
			dispatch(
				addLogFile({
					fileId: uploadedLog.fileId,
					filename: uploadedLog.filename,
					source: "upload"
				}),
			);
		} catch (error) {
			console.error("Failed to upload log:", error);
		} finally {
			setIsUploading(false);
			event.target.value = "";
		}
	};

	return (
		<aside
			className="relative flex h-screen shrink-0 flex-col border-r border-app-border bg-app-surface text-app-text"
			style={{ width }}
		>
			<div className="border-b border-app-border p-6">
				<h1 className="text-2xl font-bold text-app-accent">
					Log Explorer
				</h1>
				<p className="mt-1 text-sm text-app-muted">
					Modern Log Analyzer
				</p>
			</div>

			<nav className="flex flex-1 flex-col gap-4 p-4">
				<input
					ref={fileInputRef}
					type="file"
					accept=".log,.txt"
					className="hidden"
					onChange={handleFileChange}
				/>

				<button
					className="flex w-full items-center gap-2 rounded-lg border border-app-border bg-app-surface-muted px-3 py-2 text-left text-sm font-medium text-app-text shadow-sm shadow-black/10 transition hover:border-app-accent hover:bg-app-bg disabled:cursor-not-allowed disabled:opacity-60"
					type="button"
					onClick={openFilePicker}
					disabled={isUploading}
				>
					<FolderOpen size={16} className="text-app-accent" />
					{isUploading ? "Uploading..." : "Open Log"}
				</button>

				<div className="h-px bg-app-border" />

				<FolderPathInput hasFolder={Boolean(rootFolder)} onOpenFolder={handleOpenFolder} />

				{rootFolder && (
					<ExplorerTree rootFolder={rootFolder} />
				)}

				<div className="h-px bg-app-border" />

				<button className="flex items-center gap-3 rounded-lg px-4 py-3 text-app-muted transition hover:bg-app-surface-muted hover:text-app-text" type="button">
					<Clock size={20} />
					Recent Files
				</button>
			</nav>

			<div className="space-y-2 border-t border-app-border p-4">
				<button
					className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-app-muted transition hover:bg-app-surface-muted hover:text-app-text"
					type="button"
					onClick={toggleTheme}
					aria-pressed={isDarkTheme}
				>
					{isDarkTheme ? <Moon size={20} /> : <Sun size={20} />}
					{isDarkTheme ? "Dark Theme" : "Light Theme"}
				</button>
				<button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-app-muted transition hover:bg-app-surface-muted hover:text-app-text" type="button">
					<Settings size={20} />
					Settings
				</button>
			</div>

			<div
				className="absolute right-0 top-0 h-full w-1 cursor-col-resize bg-transparent transition hover:bg-app-accent/70"
				role="separator"
				aria-label="Resize sidebar"
				aria-orientation="vertical"
				onPointerDown={onResizeStart}
			/>
		</aside>
	);
}
