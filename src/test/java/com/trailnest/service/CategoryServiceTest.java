package com.trailnest.service;

import com.trailnest.entity.Category;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.repository.CategoryRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private CategoryService categoryService;

    @Test
    void create_throwsOnDuplicate() {
        Category category = new Category();
        category.setName("Circular");
        when(categoryRepository.existsByNameIgnoreCase("Circular")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> categoryService.create(category));
    }

    @Test
    void findById_returnsCategory() {
        Category category = new Category();
        category.setId(1L);
        category.setName("Panoramic");
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));

        assertEquals("Panoramic", categoryService.findById(1L).getName());
    }

    @Test
    void update_andDelete_work() {
        Category existing = new Category();
        existing.setId(1L);
        existing.setName("Old");
        Category updated = new Category();
        updated.setName("New");

        when(categoryRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(categoryRepository.existsByNameIgnoreCase("New")).thenReturn(false);
        when(categoryRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(categoryRepository.existsById(1L)).thenReturn(true);

        assertEquals("New", categoryService.update(1L, updated).getName());
        categoryService.delete(1L);
        verify(categoryRepository).deleteById(1L);
    }
}
